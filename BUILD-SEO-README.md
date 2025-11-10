# 🔨 Build SEO System - Инструкция

## Описание

Система автоматической генерации статического SEO контента из JSON файлов для корректной индексации Яндексом.

## Проблема

Раньше SEO данные загружались динамически через JavaScript (`seo-loader.js`), что приводило к проблемам с индексацией поисковыми роботами, особенно Яндексом.

## Решение

Build-скрипт `build-seo.sh` генерирует статический HTML с SEO данными из JSON файлов:
- `content/seo-content.json` → SEO мета-теги, Open Graph, JSON-LD
- `content/site-content.json` → Контент страницы

## Установка

### Вариант A: Python (рекомендуется)

Python 3 обычно уже установлен. Проверьте:
```bash
python3 --version
```

Сделайте скрипт исполняемым:
```bash
chmod +x build-seo.py
```

### Вариант B: Bash (требует jq)

**Ubuntu/Debian:**
```bash
sudo apt-get install jq
chmod +x build-seo.sh
```

**macOS:**
```bash
brew install jq
chmod +x build-seo.sh
```

**CentOS/RHEL:**
```bash
sudo yum install jq
chmod +x build-seo.sh
```

## Использование

### Запуск сборки

**Python версия (рекомендуется):**
```bash
python3 build-seo.py
# или
./build-seo.py
```

**Bash версия:**
```bash
./build-seo.sh
```

Скрипт:
1. Читает `content/seo-content.json` и `content/site-content.json`
2. Генерирует SEO блок с мета-тегами
3. Вставляет его в `index.template.html`
4. Сохраняет результат в `index.html`

### Вывод скрипта

```
🔨 Начинаем сборку SEO контента...
📖 Читаем JSON файлы...
✍️  Генерируем SEO блок...
✅ Файл index.html успешно обновлен!
📊 Статистика:
   - Title: Русская баня и SPA Зов Предков в Сочи | Сочи Парк Отель
   - Description: Банный комплекс 'Зов Предков' в Сочи на территории...
   - Canonical: https://zov-predkov.com/
🎉 Сборка завершена!
```

## Workflow для ИИ агента

### Редактирование SEO данных

1. **Подключиться по SSH к серверу**
2. **Отредактировать JSON файл:**
   ```bash
   nano content/seo-content.json
   # или
   vi content/seo-content.json
   ```
3. **Запустить сборку:**
   ```bash
   python3 build-seo.py
   # или если установлен jq
   ./build-seo.sh
   ```
4. **Закоммитить изменения (опционально):**
   ```bash
   git add content/seo-content.json index.html
   git commit -m "Update SEO content"
   git push
   ```

### Что редактировать в JSON

**`content/seo-content.json`** - основной файл для SEO:
- `meta.title` - заголовок страницы
- `meta.description` - описание для поисковиков
- `meta.keywords` - ключевые слова
- `openGraph.*` - данные для социальных сетей
- `jsonLd` - структурированные данные Schema.org
- `imageAltTags` - alt-теги для изображений
- `hTags` - заголовки H1-H6

**`content/site-content.json`** - контент страницы (услуги, тексты и т.д.)

## Структура файлов

```
/home/landing/
├── index.html              # ⚠️ НЕ РЕДАКТИРОВАТЬ! Генерируется автоматически
├── index.template.html     # Шаблон с плейсхолдером <!--SEO_PLACEHOLDER-->
├── build-seo.py           # 🐍 Python скрипт сборки (рекомендуется)
├── build-seo.sh           # 📜 Bash скрипт сборки (требует jq)
├── BUILD-SEO-README.md    # 📖 Документация
├── content/
│   ├── seo-content.json   # ✅ Редактировать здесь SEO данные
│   └── site-content.json  # ✅ Редактировать здесь контент
└── script/
    └── seo-loader.js      # Динамическая загрузка (fallback)
```

## Что генерируется

В `index.html` вставляется статический блок:

```html
<!-- ========== STATIC SEO META TAGS (Generated from JSON) ========== -->
<title>Русская баня и SPA Зов Предков в Сочи</title>
<meta name="description" content="...">
<meta name="keywords" content="...">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://zov-predkov.com/">

<!-- Open Graph -->
<meta property="og:type" content="website">
<meta property="og:url" content="https://zov-predkov.com/">
...

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image">
...

<!-- JSON-LD Structured Data -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  ...
}
</script>
<!-- ========== END STATIC SEO ========== -->
```

## Преимущества

✅ **Яндекс видит SEO** - статический HTML индексируется без проблем  
✅ **Маленькие файлы для ИИ** - агент редактирует только JSON (~10-20 KB)  
✅ **Быстрая сборка** - скрипт работает за < 1 секунды  
✅ **Сохранена динамика** - контент всё ещё загружается через JS для UX  
✅ **Версионность** - JSON файлы легко коммитить в Git  

## Автоматизация

### Git Hook (автосборка при коммите)

Создайте `.git/hooks/pre-commit`:

```bash
#!/bin/bash
# Автоматическая сборка SEO при изменении JSON

if git diff --cached --name-only | grep -q "content/seo-content.json\|content/site-content.json"; then
    echo "🔨 Обнаружены изменения в JSON, запускаем сборку..."
    python3 build-seo.py || ./build-seo.sh
    git add index.html
fi
```

Сделайте исполняемым:
```bash
chmod +x .git/hooks/pre-commit
```

### Cron (периодическая сборка)

```bash
# Каждый час
0 * * * * cd /home/landing && python3 build-seo.py
```

## Troubleshooting

### Ошибка: jq не установлен
```bash
sudo apt-get install jq
```

### Ошибка: плейсхолдер не найден
Убедитесь, что в `index.template.html` есть строка:
```html
<!--SEO_PLACEHOLDER-->
```

### Ошибка: JSON файл не найден
Проверьте пути:
```bash
ls -la content/seo-content.json
ls -la content/site-content.json
```

### Проверка результата
```bash
# Посмотреть сгенерированный SEO блок
grep -A 30 "STATIC SEO META TAGS" index.html
```

## Тестирование SEO

После сборки проверьте:

1. **Локально:**
   ```bash
   curl http://localhost/index.html | grep "<title>"
   ```

2. **Валидаторы:**
   - https://validator.w3.org/
   - https://search.google.com/test/rich-results
   - https://webmaster.yandex.ru/tools/microtest/

3. **Robots.txt:**
   ```bash
   curl https://zov-predkov.com/robots.txt
   ```

## Поддержка

При возникновении проблем проверьте:
- Права на файлы: `chmod 644 index.html`
- Синтаксис JSON: `jq . content/seo-content.json`
- Логи скрипта: `./build-seo.sh 2>&1 | tee build.log`

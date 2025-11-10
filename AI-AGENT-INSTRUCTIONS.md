# 🤖 Инструкция для ИИ агента по редактированию SEO

## Быстрый старт

### 1. Редактирование SEO данных

```bash
# Подключитесь по SSH
ssh user@server

# Перейдите в директорию
cd /home/landing

# Отредактируйте JSON файл
nano content/seo-content.json
# или
vi content/seo-content.json
```

### 2. Запуск сборки

```bash
python3 build-seo.py
```

### 3. Проверка результата

```bash
# Проверьте title
grep "<title>" index.html

# Проверьте description
grep 'name="description"' index.html

# Проверьте JSON-LD
grep -A 20 "application/ld+json" index.html
```

### 4. Коммит изменений (опционально)

```bash
git add content/seo-content.json index.html
git commit -m "Update SEO: [описание изменений]"
git push
```

---

## Что редактировать в seo-content.json

### Основные мета-теги
```json
{
  "meta": {
    "title": "Заголовок страницы (50-60 символов)",
    "description": "Описание для поисковиков (150-160 символов)",
    "keywords": "ключевое слово 1, ключевое слово 2, ...",
    "robots": "index, follow",
    "canonical": "https://zov-predkov.com/"
  }
}
```

### Open Graph (соцсети)
```json
{
  "openGraph": {
    "type": "website",
    "url": "https://zov-predkov.com/",
    "title": "Заголовок для соцсетей",
    "description": "Описание для соцсетей",
    "image": "https://zov-predkov.com/img/logo2.svg",
    "locale": "ru_RU",
    "siteName": "Зов Предков"
  }
}
```

### JSON-LD (структурированные данные)
```json
{
  "jsonLd": {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Название бизнеса",
    "description": "Описание бизнеса",
    "url": "https://zov-predkov.com",
    "telephone": "+79181401005",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Континентальный проспект, 6к 5/2",
      "addressLocality": "Сочи",
      "addressRegion": "Краснодарский край",
      "addressCountry": "RU"
    }
  }
}
```

### Alt-теги для изображений
```json
{
  "imageAltTags": {
    "hero_images": {
      "/img/hero.jpg": "Описание изображения для SEO"
    },
    "services": {
      "pareniya": {
        "/img/services/pareniya/01.jpg": "Описание услуги парения"
      }
    }
  }
}
```

### Заголовки H1-H6
```json
{
  "hTags": {
    "h1": "Основной заголовок страницы",
    "h2": {
      "services": "Заголовок секции услуг",
      "about": "Заголовок секции о нас"
    }
  }
}
```

---

## Важные правила

### ✅ DO (Делать)

1. **Всегда запускайте сборку** после редактирования JSON
2. **Проверяйте результат** перед коммитом
3. **Используйте валидный JSON** (проверяйте синтаксис)
4. **Сохраняйте структуру** файла
5. **Пишите осмысленные commit message**

### ❌ DON'T (Не делать)

1. **НЕ редактируйте** `index.html` напрямую (он генерируется автоматически)
2. **НЕ удаляйте** обязательные поля из JSON
3. **НЕ используйте** специальные символы без экранирования
4. **НЕ забывайте** запускать сборку после изменений
5. **НЕ коммитьте** невалидный JSON

---

## Проверка JSON синтаксиса

```bash
# Проверка валидности JSON
python3 -m json.tool content/seo-content.json

# Или с помощью jq (если установлен)
jq . content/seo-content.json
```

---

## Частые задачи

### Изменить title и description

```bash
# 1. Откройте файл
nano content/seo-content.json

# 2. Найдите секцию "meta"
# 3. Измените "title" и "description"
# 4. Сохраните (Ctrl+O, Enter, Ctrl+X)

# 5. Запустите сборку
python3 build-seo.py

# 6. Проверьте
grep "<title>" index.html
```

### Добавить новое изображение с alt-тегом

```bash
# 1. Откройте файл
nano content/seo-content.json

# 2. Найдите секцию "imageAltTags"
# 3. Добавьте новую запись:
#    "/img/new-image.jpg": "Описание нового изображения"

# 4. Запустите сборку
python3 build-seo.py
```

### Обновить контактную информацию

```bash
# 1. Откройте файл
nano content/seo-content.json

# 2. Найдите секцию "jsonLd"
# 3. Измените "telephone", "address" и т.д.

# 4. Запустите сборку
python3 build-seo.py
```

---

## Troubleshooting

### Ошибка: Invalid JSON

```bash
# Проверьте синтаксис
python3 -m json.tool content/seo-content.json

# Типичные ошибки:
# - Лишняя запятая в конце массива/объекта
# - Незакрытые кавычки
# - Неэкранированные спецсимволы
```

### Ошибка: плейсхолдер не найден

```bash
# Проверьте наличие шаблона
ls -la index.template.html

# Если отсутствует, создайте:
cp index.html index.template.html
# И добавьте <!--SEO_PLACEHOLDER--> в <head>
```

### Изменения не применились

```bash
# 1. Проверьте, что сборка прошла успешно
python3 build-seo.py

# 2. Проверьте содержимое index.html
head -n 50 index.html

# 3. Очистите кеш браузера или используйте Ctrl+Shift+R
```

---

## Полезные команды

```bash
# Просмотр текущего title
grep "<title>" index.html | sed 's/<[^>]*>//g'

# Просмотр текущего description
grep 'name="description"' index.html | grep -oP 'content="\K[^"]*'

# Просмотр JSON-LD
grep -A 30 "application/ld+json" index.html | head -n 30

# Поиск всех alt-тегов
grep -o 'alt="[^"]*"' index.html

# Проверка размера файлов
ls -lh content/*.json index.html
```

---

## Контакты и поддержка

При возникновении проблем:

1. Проверьте логи: `python3 build-seo.py 2>&1 | tee build.log`
2. Прочитайте полную документацию: `cat BUILD-SEO-README.md`
3. Проверьте синтаксис JSON: `python3 -m json.tool content/seo-content.json`

---

## Примеры изменений

### Пример 1: Обновление заголовка

**Было:**
```json
"title": "Старый заголовок"
```

**Стало:**
```json
"title": "Новый оптимизированный заголовок | Ключевые слова"
```

**Команды:**
```bash
nano content/seo-content.json  # Изменить title
python3 build-seo.py           # Собрать
git add content/seo-content.json index.html
git commit -m "Update SEO: optimize title for Yandex"
git push
```

### Пример 2: Добавление нового alt-тега

**Добавить в imageAltTags:**
```json
"services": {
  "massage": {
    "/img/services/massage/04.jpg": "Новый вид массажа в банном комплексе Зов Предков"
  }
}
```

**Команды:**
```bash
nano content/seo-content.json  # Добавить alt-тег
python3 build-seo.py           # Собрать
grep "massage/04.jpg" index.html  # Проверить (не найдет, т.к. изображение загружается динамически)
```

---

**Важно:** Этот файл создан специально для ИИ агента. Храните его в корне проекта и обращайтесь к нему при необходимости.

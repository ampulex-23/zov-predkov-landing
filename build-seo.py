#!/usr/bin/env python3
"""
Build script для генерации статического SEO в index.html из JSON
Использование: python3 build-seo.py или ./build-seo.py
"""

import json
import sys
from pathlib import Path

# Пути к файлам
SEO_JSON = Path("content/seo-content.json")
SITE_JSON = Path("content/site-content.json")
INDEX_HTML = Path("index.html")
INDEX_TEMPLATE = Path("index.template.html")

def load_json(filepath):
    """Загрузка JSON файла"""
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            return json.load(f)
    except FileNotFoundError:
        print(f"❌ Ошибка: файл {filepath} не найден")
        sys.exit(1)
    except json.JSONDecodeError as e:
        print(f"❌ Ошибка парсинга JSON в {filepath}: {e}")
        sys.exit(1)

def escape_html(text):
    """Экранирование HTML специальных символов"""
    if not text:
        return ""
    return (text
            .replace('&', '&amp;')
            .replace('<', '&lt;')
            .replace('>', '&gt;')
            .replace('"', '&quot;')
            .replace("'", '&#39;'))

def generate_seo_block(seo_data, site_data):
    """Генерация SEO блока из JSON данных"""
    
    meta = seo_data.get('meta', {})
    og = seo_data.get('openGraph', {})
    twitter = seo_data.get('twitter', {})
    favicon = seo_data.get('favicon', {})
    json_ld = seo_data.get('jsonLd', {})
    
    # Форматируем JSON-LD с отступами
    json_ld_str = json.dumps(json_ld, ensure_ascii=False, indent=2)
    
    seo_block = f"""  <!-- ========== STATIC SEO META TAGS (Generated from JSON) ========== -->
  <title>{escape_html(meta.get('title', ''))}</title>
  <meta name="description" content="{escape_html(meta.get('description', ''))}">
  <meta name="keywords" content="{escape_html(meta.get('keywords', ''))}">
  <meta name="robots" content="{meta.get('robots', 'index, follow')}">
  <link rel="canonical" href="{meta.get('canonical', '')}">
  
  <!-- Open Graph -->
  <meta property="og:type" content="{og.get('type', 'website')}">
  <meta property="og:url" content="{og.get('url', '')}">
  <meta property="og:title" content="{escape_html(og.get('title', ''))}">
  <meta property="og:description" content="{escape_html(og.get('description', ''))}">
  <meta property="og:image" content="{og.get('image', '')}">
  <meta property="og:locale" content="{og.get('locale', 'ru_RU')}">
  <meta property="og:site_name" content="{escape_html(og.get('siteName', ''))}">
  
  <!-- Twitter Card -->
  <meta name="twitter:card" content="{twitter.get('card', 'summary_large_image')}">
  <meta name="twitter:url" content="{twitter.get('url', '')}">
  <meta name="twitter:title" content="{escape_html(twitter.get('title', ''))}">
  <meta name="twitter:description" content="{escape_html(twitter.get('description', ''))}">
  <meta name="twitter:image" content="{twitter.get('image', '')}">
  
  <!-- Favicon -->
  <link rel="icon" href="{favicon.get('icon', '/img/logo2.svg')}" type="image/svg+xml">
  <link rel="apple-touch-icon" href="{favicon.get('appleTouchIcon', '/img/logo2.svg')}">
  
  <!-- JSON-LD Structured Data -->
  <script type="application/ld+json">
{json_ld_str}
  </script>
  <!-- ========== END STATIC SEO ========== -->"""
    
    return seo_block

def build_html():
    """Основная функция сборки"""
    print("🔨 Начинаем сборку SEO контента...")
    
    # Проверка наличия файлов
    if not INDEX_TEMPLATE.exists():
        print(f"❌ Ошибка: файл {INDEX_TEMPLATE} не найден")
        print(f"Создайте шаблон командой: cp index.html index.template.html")
        sys.exit(1)
    
    print("📖 Читаем JSON файлы...")
    seo_data = load_json(SEO_JSON)
    site_data = load_json(SITE_JSON)
    
    print("✍️  Генерируем SEO блок...")
    seo_block = generate_seo_block(seo_data, site_data)
    
    # Читаем шаблон
    try:
        with open(INDEX_TEMPLATE, 'r', encoding='utf-8') as f:
            template_content = f.read()
    except FileNotFoundError:
        print(f"❌ Ошибка: файл {INDEX_TEMPLATE} не найден")
        sys.exit(1)
    
    # Проверяем наличие плейсхолдера
    if '<!--SEO_PLACEHOLDER-->' not in template_content:
        print(f"❌ Ошибка: плейсхолдер <!--SEO_PLACEHOLDER--> не найден в {INDEX_TEMPLATE}")
        sys.exit(1)
    
    # Заменяем плейсхолдер
    result_content = template_content.replace('<!--SEO_PLACEHOLDER-->', seo_block)
    
    # Сохраняем результат
    try:
        with open(INDEX_HTML, 'w', encoding='utf-8') as f:
            f.write(result_content)
    except IOError as e:
        print(f"❌ Ошибка записи в {INDEX_HTML}: {e}")
        sys.exit(1)
    
    # Статистика
    meta = seo_data.get('meta', {})
    title = meta.get('title', '')
    description = meta.get('description', '')
    canonical = meta.get('canonical', '')
    
    print(f"✅ Файл {INDEX_HTML} успешно обновлен!")
    print("📊 Статистика:")
    print(f"   - Title: {title}")
    print(f"   - Description: {description[:60]}...")
    print(f"   - Canonical: {canonical}")
    print("🎉 Сборка завершена!")

if __name__ == "__main__":
    try:
        build_html()
    except KeyboardInterrupt:
        print("\n⚠️  Сборка прервана пользователем")
        sys.exit(1)
    except Exception as e:
        print(f"❌ Неожиданная ошибка: {e}")
        import traceback
        traceback.print_exc()
        sys.exit(1)

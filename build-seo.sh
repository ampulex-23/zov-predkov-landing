#!/bin/bash

# Build script для генерации статического SEO в index.html из JSON
# Использование: ./build-seo.sh

set -e  # Остановка при ошибке

echo "🔨 Начинаем сборку SEO контента..."

# Пути к файлам
SEO_JSON="content/seo-content.json"
SITE_JSON="content/site-content.json"
INDEX_HTML="index.html"
INDEX_TEMPLATE="index.template.html"

# Проверка наличия jq (JSON processor)
if ! command -v jq &> /dev/null; then
    echo "❌ Ошибка: jq не установлен"
    echo "Установите jq: sudo apt-get install jq (Ubuntu/Debian) или brew install jq (macOS)"
    exit 1
fi

# Проверка наличия файлов
if [ ! -f "$SEO_JSON" ]; then
    echo "❌ Ошибка: файл $SEO_JSON не найден"
    exit 1
fi

if [ ! -f "$SITE_JSON" ]; then
    echo "❌ Ошибка: файл $SITE_JSON не найден"
    exit 1
fi

if [ ! -f "$INDEX_TEMPLATE" ]; then
    echo "❌ Ошибка: файл $INDEX_TEMPLATE не найден"
    echo "Создайте шаблон командой: cp index.html index.template.html"
    exit 1
fi

echo "📖 Читаем JSON файлы..."

# Извлекаем данные из JSON
TITLE=$(jq -r '.meta.title' "$SEO_JSON")
DESCRIPTION=$(jq -r '.meta.description' "$SEO_JSON")
KEYWORDS=$(jq -r '.meta.keywords' "$SEO_JSON")
CANONICAL=$(jq -r '.meta.canonical' "$SEO_JSON")
ROBOTS=$(jq -r '.meta.robots' "$SEO_JSON")

# Open Graph
OG_TYPE=$(jq -r '.openGraph.type' "$SEO_JSON")
OG_URL=$(jq -r '.openGraph.url' "$SEO_JSON")
OG_TITLE=$(jq -r '.openGraph.title' "$SEO_JSON")
OG_DESCRIPTION=$(jq -r '.openGraph.description' "$SEO_JSON")
OG_IMAGE=$(jq -r '.openGraph.image' "$SEO_JSON")
OG_LOCALE=$(jq -r '.openGraph.locale' "$SEO_JSON")
OG_SITE_NAME=$(jq -r '.openGraph.siteName' "$SEO_JSON")

# Twitter
TWITTER_CARD=$(jq -r '.twitter.card' "$SEO_JSON")
TWITTER_URL=$(jq -r '.twitter.url' "$SEO_JSON")
TWITTER_TITLE=$(jq -r '.twitter.title' "$SEO_JSON")
TWITTER_DESCRIPTION=$(jq -r '.twitter.description' "$SEO_JSON")
TWITTER_IMAGE=$(jq -r '.twitter.image' "$SEO_JSON")

# Favicon
FAVICON_ICON=$(jq -r '.favicon.icon' "$SEO_JSON")
FAVICON_APPLE=$(jq -r '.favicon.appleTouchIcon' "$SEO_JSON")

# JSON-LD (экранируем для вставки в HTML)
JSON_LD=$(jq -c '.jsonLd' "$SEO_JSON")

# H1 из site-content.json
H1_TEXT=$(jq -r '.hero.title' "$SITE_JSON" | sed 's/<[^>]*>//g')  # Убираем HTML теги для fallback

echo "✍️  Генерируем SEO блок..."

# Создаем SEO блок
SEO_BLOCK="  <!-- ========== STATIC SEO META TAGS (Generated from JSON) ========== -->
  <title>$TITLE</title>
  <meta name=\"description\" content=\"$DESCRIPTION\">
  <meta name=\"keywords\" content=\"$KEYWORDS\">
  <meta name=\"robots\" content=\"$ROBOTS\">
  <link rel=\"canonical\" href=\"$CANONICAL\">
  
  <!-- Open Graph -->
  <meta property=\"og:type\" content=\"$OG_TYPE\">
  <meta property=\"og:url\" content=\"$OG_URL\">
  <meta property=\"og:title\" content=\"$OG_TITLE\">
  <meta property=\"og:description\" content=\"$OG_DESCRIPTION\">
  <meta property=\"og:image\" content=\"$OG_IMAGE\">
  <meta property=\"og:locale\" content=\"$OG_LOCALE\">
  <meta property=\"og:site_name\" content=\"$OG_SITE_NAME\">
  
  <!-- Twitter Card -->
  <meta name=\"twitter:card\" content=\"$TWITTER_CARD\">
  <meta name=\"twitter:url\" content=\"$TWITTER_URL\">
  <meta name=\"twitter:title\" content=\"$TWITTER_TITLE\">
  <meta name=\"twitter:description\" content=\"$TWITTER_DESCRIPTION\">
  <meta name=\"twitter:image\" content=\"$TWITTER_IMAGE\">
  
  <!-- Favicon -->
  <link rel=\"icon\" href=\"$FAVICON_ICON\" type=\"image/svg+xml\">
  <link rel=\"apple-touch-icon\" href=\"$FAVICON_APPLE\">
  
  <!-- JSON-LD Structured Data -->
  <script type=\"application/ld+json\">
$JSON_LD
  </script>
  <!-- ========== END STATIC SEO ========== -->"

# Создаем временный файл
TEMP_FILE=$(mktemp)

# Заменяем плейсхолдер в шаблоне
if grep -q "<!--SEO_PLACEHOLDER-->" "$INDEX_TEMPLATE"; then
    # Используем awk для многострочной замены
    awk -v seo="$SEO_BLOCK" '{
        if ($0 ~ /<!--SEO_PLACEHOLDER-->/) {
            print seo
        } else {
            print $0
        }
    }' "$INDEX_TEMPLATE" > "$TEMP_FILE"
    
    # Заменяем index.html
    mv "$TEMP_FILE" "$INDEX_HTML"
    
    echo "✅ Файл $INDEX_HTML успешно обновлен!"
    echo "📊 Статистика:"
    echo "   - Title: $TITLE"
    echo "   - Description: ${DESCRIPTION:0:60}..."
    echo "   - Canonical: $CANONICAL"
else
    echo "❌ Ошибка: плейсхолдер <!--SEO_PLACEHOLDER--> не найден в $INDEX_TEMPLATE"
    rm "$TEMP_FILE"
    exit 1
fi

echo "🎉 Сборка завершена!"

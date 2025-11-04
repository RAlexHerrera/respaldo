#!/bin/sh
PACKAGE_CHECKSUM_FILE="/tmp/package.checksum"
if [ ! -f "$PACKAGE_CHECKSUM_FILE" ]; then
  md5sum package.json > "$PACKAGE_CHECKSUM_FILE"
fi
while true; do
  CURRENT_CHECKSUM=$(md5sum package.json)
  STORED_CHECKSUM=$(cat "$PACKAGE_CHECKSUM_FILE")
  if [ "$CURRENT_CHECKSUM" != "$STORED_CHECKSUM" ]; then
    echo "📦 Detected package.json changes, reinstalling dependencies..."
    pnpm install
    echo "$CURRENT_CHECKSUM" > "$PACKAGE_CHECKSUM_FILE"
    echo "✅ Dependencies updated successfully!"
  fi
  sleep 2
done

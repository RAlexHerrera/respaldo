#!/bin/sh

echo "🚀 Starting development server with dependency hot reload..."

# Función para instalar dependencias si package.json cambió
check_dependencies() {
    PACKAGE_CHECKSUM_FILE="/tmp/package.checksum"
    
    if [ ! -f "$PACKAGE_CHECKSUM_FILE" ]; then
        echo "Initial dependency check..."
        md5sum package.json > "$PACKAGE_CHECKSUM_FILE"
    fi
    
    while true; do
        CURRENT_CHECKSUM=$(md5sum package.json 2>/dev/null)
        STORED_CHECKSUM=$(cat "$PACKAGE_CHECKSUM_FILE" 2>/dev/null)
        
        if [ "$CURRENT_CHECKSUM" != "$STORED_CHECKSUM" ]; then
            echo "Detected package.json changes, reinstalling dependencies..."
            npm install --silent
            echo "$CURRENT_CHECKSUM" > "$PACKAGE_CHECKSUM_FILE"
            echo "Dependencies updated successfully!"
        fi
        
        sleep 3
    done
}

# Ejecutar monitoreo en background
check_dependencies &

# Ejecutar Vite
exec npm run dev -- --host 0.0.0.0 --port 5173

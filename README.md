# PI_JSONs_2025

# Configuración del entorno de desarrollo
La sección siguiente es únicamente válida para entornos Linux. 

## Instalar NVM (Node Version Manager):
Descargar e instalar NVM:
```
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
```

Cargar el script de NVM en la sesión actual:  
```\. "$HOME/.nvm/nvm.sh```

## Instalar Node.js versión 22 (LTS)
Primero instalar Node.js:
```
nvm install 22
```

Verificar que se haya instalado la versión esperada:
```
node -v
```

## Manejo de paquetes (npm)
Para instalar un paquete en node, utilizar:
```
cd backend/src
npm install <paquete>
```

## Instalar dependencias
```
cd backend/src
npm install
```

Para el caso específico del `linter` en el "frontend", usar:
```
cd frontend/src
npm install
```

## Ejecutar la aplicación 
```
backend/src
node index.js
```

## Linter (ESLint)
Para correr el linter desde la consola, usar:
```
npm run lint
```

## Visual Studio Code:   

Instalar las siguientes extensiones:
- ESLint
- Error Lens

Posteriormente, ingresar a ```Settings```, ingresar en la barra de búsqueda la palabra "Save" y seleccionar la opción ```Editor: Format On Save```.




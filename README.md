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


# Configuración de mTLS para la conexión con la base de datos Oracle

## Descargar e instalar ```Oracle Instant Client```.

Desde la raíz de Linux, ejecutar lo siguiente:
```
 cd /opt
 sudo mkdir -p oracle
 cd oracle
```
```
 sudo wget https://download.oracle.com/otn_software/linux/instantclient/2370000/instantclient-basic-linux.x64-23.7.0.25.01.zip
```
```
 sudo wget https://download.oracle.com/otn_software/linux/instantclient/2370000/instantclient-sdk-linux.x64-23.7.0.25.01.zip
```
```
 sudo unzip instantclient-basic-linux.x64-23.7.0.25.01.zip   
```
En el último comando, introducir ```y``` las veces necesarias. 

Posteriormente,
````
sudo apt install -y libaio1
````
```
sudo sh -c "echo /opt/oracle/instantclient_23_7 > \
      /etc/ld.so.conf.d/oracle-instantclient.conf"
```
```
sudo ldconfig
```
```
export LD_LIBRARY_PATH=/opt/oracle/instantclient_23_7:$LD_LIBRARY_PATH
```
```
sudo rm *.zip
```

## Configurar variables de entorno a nivel de sistema 
```
cd
nano .bashrc
```
Buscar la línea que dice ``#export GCC_COLORS='...'`` y pegar ``export LD_LIBRARY_PATH=/opt/oracle/instantclient_23_7:$LD_LIBRARY_PATH``. Posteriormente, presionar ``ctrl + s`` y ``ctrl + x``.

```
source .bashrc
```

~~Estoy sintiendo algo por Oracle y no es exactamente amor.~~

## Configurar el ``wallet``
1) Descargar el ``wallet`` u obtenerla del administrador. 
2) Mover los credenciales del `wallet` descomprimido a la carpeta con el ``Instant Client``. En mi caso, moví el `wallet` al `Desktop`. 
```
cd /opt/oracle/instantclient_23_7
sudo mkdir -p network\admin
cd network/admin/
sudo cp ~/Desktop/Wallet_CI0128.zip .
sudo unzip Wallet_CI0128.zip
```
Para el último comando introducir `y`.

```
sudo rm Wallet_CI0128.zip
```
~~Todavía no han terminado, pero más sufrí yo.~~

## Configurar credenciales
Los credenciales se manejan en el archivo `.env` en la carpeta ``backend/src`. El archivo debe tener la siguiente estructura:

```
DB_USER=...
DB_PASSWORD=...
DB_CONNECTION_STRING=...
DB_WALLER_LOCATION=...
``` 


FarmaCo — Pharmacy Search (React + Express BFF)

ESTRUCTURA DEL PROYECTO

Este repositorio contiene dos aplicaciones separadas:

- client/
  Frontend React + Vite (UI)

- pharmacy-search-soaml-clean/server/
  Backend Express (BFF) implementado con Clean Architecture y modelado explícito en SoaML.

Nota:
El backend se encuentra dentro de una subcarpeta adicional debido a la evolución del proyecto durante el desarrollo.
Esta organización no afecta la ejecución ni la evaluación del sistema.

----------------------------------------------------------------

CÓMO EJECUTAR EL PROYECTO

BACKEND (BFF)

1. Ir a la carpeta del backend:

cd pharmacy-search-soaml-clean/server

2. Instalar dependencias:

npm install

3. Ejecutar el servidor:

npm run dev

El backend se levanta en:
http://localhost:5050

Endpoints disponibles:
- GET  /api/health
- POST /api/pharmacies/search

----------------------------------------------------------------

FRONTEND (REACT)

1. Ir a la carpeta del frontend:

cd client

2. Instalar dependencias:

npm install

3. Ejecutar el frontend:

npm run dev

El frontend se levanta en:
http://localhost:5173

----------------------------------------------------------------

ARQUITECTURA (SEGÚN DIAGRAMAS SoaML)

Flujo del sistema:

React UI
→ Express BFF (Ports / UseCases)
→ AWS API Gateway (Pharmacy Network)

Servicio implementado:

Pharmacy Search Service

Interfaz SoaML:

IPharmacyDirectory
Operación:
findPharmacies(criteria : SearchCriteria)

Respuesta:
PharmacyList

Esta interfaz corresponde exactamente al diagrama SoaML entregado.

----------------------------------------------------------------

CORRESPONDENCIA DIAGRAMA SoaML → CÓDIGO

SERVICE INTERFACE — PHARMACY SEARCH SERVICE

Endpoint HTTP expuesto por el BFF:
POST /api/pharmacies/search

Archivo:
server/src/infrastructure/web/routes.js

Este endpoint representa la ServiceInterface del diagrama SoaML.

----------------------------------------------------------------

PROVIDER INTERFACE (SoaML)

Interfaz:
IPharmacyDirectory

Operación:
findPharmacies(criteria : SearchCriteria)

Archivo (Puerto):
server/src/application/ports/IPharmacyDirectory.js

Implementación concreta (Adapter AWS):
server/src/infrastructure/http/AwsPharmacyDirectoryAdapter.js

Este adapter actúa como Provider del servicio externo (AWS API Gateway),
tal como se muestra en el diagrama SoaML.

----------------------------------------------------------------

CONSUMER ACK (SoaML)

Interfaz:
ISearchResult

Callbacks:
- onResultsReceived(list : PharmacyList)
- onSearchFailed(errorMessage : string)

Archivo (Puerto):
server/src/application/ports/ISearchResult.js

Implementación (Presenter HTTP):
server/src/infrastructure/web/presenter.js

Este componente representa explícitamente el Consumer ACK del diagrama SoaML.

----------------------------------------------------------------

USE CASE (APPLICATION LAYER)

Caso de uso:
FindPharmacies

Responsabilidades:
- Expone la operación SoaML findPharmacies
- Orquesta la interacción con el Provider IPharmacyDirectory
- Mantiene independencia de infraestructura (Clean Architecture)

Archivo:
server/src/application/usecases/FindPharmacies.js

----------------------------------------------------------------

MESSAGETYPES (DTOs SoaML)

SearchCriteria (Request)

Estructura:
- prescriptionCode : string
- userLocation : GeoLocation
- searchRadiusKM : number

GeoLocation:
- latitude : number
- longitude : number

Archivos:
- server/src/domain/messages/SearchCriteria.js
- server/src/domain/messages/GeoLocation.js

Ejemplo de Request:

{
  "prescriptionCode": "RX-DEMO-0001",
  "userLocation": {
    "latitude": -2.90055,
    "longitude": -79.00453
  },
  "searchRadiusKM": 5
}

----------------------------------------------------------------

PharmacyList (Response)

Estructura:
- items : Pharmacy[]
- totalFound : number

Archivo:
- server/src/domain/messages/PharmacyList.js

Ejemplo de Response:

{
  "items": [
    {
      "pharmacyName": "Farmacia Central",
      "address": "Av. Principal 123",
      "location": {
        "latitude": -2.90055,
        "longitude": -79.00453
      },
      "distanceKM": 1.2,
      "hasCompleteStock": true,
      "medicinesInStock": []
    },
    {
      "pharmacyName": "Farmacia Norte",
      "address": "Calle Secundaria 456",
      "location": {
        "latitude": -2.90055,
        "longitude": -79.00453
      },
      "distanceKM": 2.8,
      "hasCompleteStock": false,
      "medicinesInStock": []
    }
  ],
  "totalFound": 2
}

----------------------------------------------------------------

INTEGRACIÓN CON AWS

El BFF se conecta a un servicio externo mediante AWS API Gateway.

Configuración:
Variable de entorno:
PHARMACY_DIRECTORY_BASE

Valor por defecto utilizado en el proyecto:
https://0yh2d1tkbh.execute-api.us-east-1.amazonaws.com/Prod

Archivo responsable de la integración:
server/src/infrastructure/http/AwsPharmacyDirectoryAdapter.js

----------------------------------------------------------------

Este proyecto implementa de forma explícita los elementos mostrados en los diagramas SoaML:
- Service Interface
- Provider Interface
- Consumer ACK
- MessageTypes
- Flujo de interacción entre UI, BFF y servicios externos

La correspondencia entre diagramas y código es directa y verificable.

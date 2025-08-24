
# 🚀 SAP BTP XSUAA Proof of Concept (POC)
> **Portfolio-Projekt** von Markus Mildner  
> Demonstriert rollenbasierte Authentifizierung, CAP-Services und Fiori-Integration  
> Fokus: Verständnis der Konzepte & Umsetzung auf **SAP BTP**-Technologien.

---

## 🧩 Überblick

Dieses Proof-of-Concept-Projekt zeigt, wie man auf der **SAP Business Technology Platform (BTP)**:

- **CAP-Services** (Cloud Application Programming Model) aufbaut  
- **XSUAA-Authentifizierung** (OAuth2 + JWT) integriert  
- **Rollenbasierte Zugriffskontrolle** (RBAC) implementiert  
- **Fiori/UI5-Integration** ermöglicht  
- Lokale Entwicklung mit **SQLite** und **Mocked Auth** simuliert

Der Fokus liegt **nicht** auf einer vollständigen Unternehmenslösung, sondern auf dem **Verständnis der Prinzipien** und deren **praktischer Umsetzung**.

---

## 🏗️ Architektur

[Browser / REST-Client]
        |
        v
   [CAP Service]
 - OData V4 Endpoints
 - Auth-Check @requires
 - Business Logik (Handlers)
        |
   [Auth Provider]
   - Mocked Roles (local)
   - XSUAA-ready (BTP)
        |
   [SQLite DB]
 - Seeded Demo-Daten
 - CRUD Operations

- **CAP Service** stellt die OData-Endpunkte bereit (`/odata/v4/catalog`).
- **RBAC** erfolgt über `@requires`-Annotationen in `service.cds`.
- **Mocked Auth** simuliert XSUAA lokal (`admin/admin` & `user/user`).
- **XSUAA-ready**: Projektstruktur ist kompatibel für Enterprise-Szenarien.

---

## 📦 Features

| Feature                    | Status | Beschreibung                                  |
|--------------------------|--------|-----------------------------------------------|
| **CAP Service**         | ✅     | Vendors-Service mit CRUD-Operationen          |
| **RBAC**                | ✅     | Zugriffskontrolle via Scopes & Rollen         |
| **Mocked Auth**         | ✅     | Admin & User-Rollen lokal                     |
| **XSUAA-Integration**   | 🟡     | Struktur vorbereitet, lokal deaktiviert       |
| **SQLite DB**          | ✅     | Persistenz + Seed-Daten                       |
| **Fiori-ready**        | 🟡     | Frontend-Integration möglich, optional        |

---

## 🗄️ Datenmodell

**`db/schema.cds`**
```cds
namespace demo;

entity Vendors {
  key ID     : UUID;
      name   : String(111);
      rating : Integer default 3;
      active : Boolean default true;
}
```

**Seed-Daten:** `db/data/demo-Vendors.csv`
```csv
ID,name,rating,active
11111111-1111-1111-1111-111111111111,ACME GmbH,3,true
22222222-2222-2222-2222-222222222222,Globex AG,4,true
33333333-3333-3333-3333-333333333333,Initech GmbH,2,false
```

---

## 🔐 Rollen & Berechtigungen

| Rolle  | Rechte                          | Beispiel-Endpunkte                |
|--------|-------------------------------|----------------------------------|
| **User** | Lesen (`GET`)                 | `/catalog/Vendors`               |
| **Admin** | Lesen + Schreiben + Aktionen | `/catalog/Vendors`, `PromoteVendor` |

Definiert in `service.cds`:
```cds
@requires: 'User'
entity Vendors as projection on demo.Vendors;

@requires: 'Admin'
action PromoteVendor(ID: UUID) returns String;
```

---

## 🧑‍💻 Lokales Setup

### 1. Installation
```bash
git clone https://github.com/<dein-user>/xsuaa-poc.git
cd xsuaa-poc
npm install
```

### 2. DB initialisieren
```bash
npx cds deploy --to sqlite:sqlite.db
```

### 3. Server starten
```bash
npm run watch
```

Läuft standardmäßig auf:  
**http://localhost:4004/odata/v4/catalog/Vendors**

---

## 🔎 Testen der Endpunkte

### 1. Vendor anlegen (Admin)
```bash
curl -u admin:admin   -H "Content-Type: application/json"   -d '{"name":"ACME GmbH","rating":3,"active":true}'   http://localhost:4004/odata/v4/catalog/Vendors
```

### 2. Vendors abrufen (User)
```bash
curl -u user:user   http://localhost:4004/odata/v4/catalog/Vendors
```

### 3. Vendor promoten (Admin)
```bash
curl -u admin:admin   -H "Content-Type: application/json"   -d '{"ID":"<UUID>"}'   http://localhost:4004/odata/v4/catalog/PromoteVendor
```

---

## 🛠️ Verwendete Technologien

| Technologie  | Zweck                             |
|-------------|-----------------------------------|
| **SAP CAP** | Backend-Framework, OData V4       |
| **SQLite**  | Lokale DB-Persistenz              |
| **Mocked Auth** | Simulation XSUAA lokal         |
| **XSUAA** *(optional)* | OAuth2/JWT Authentifizierung |
| **Node.js** | Runtime für CAP                   |

---

## 🧠 Lernziele & Mehrwert

Dieses Projekt demonstriert:
- **SAP BTP Grundlagen**: Auth, RBAC, CAP-Services
- **XSUAA-Konzept**: Wie man Scopes & Rollen integriert
- **Enterprise Readiness**: Lokales POC → produktionsnah vorbereitet
- **Eigenständige Umsetzung**: Vom Datenmodell bis zur API-Sicherung

---

## 🏁 Nächste Schritte

- **Optional**: XSUAA-Integration gegen echte Instanz testen
- **Optional**: Fiori/UI5-Frontend hinzufügen
- **Optional**: Deployment-Szenario für SAP BTP (mit Approuter)

---

## 📸 Screenshots (Platzhalter)

> Hier kannst du Screenshots einfügen:
- Login/Forbidden-Seite
- Erfolgreicher API-Call
- DB-Inhalte
- Architekturdiagramm

---

## 👤 Autor

**Markus Mildner**  
Softwareentwickler | SAP BTP & CAP Enthusiast  
📧 markus@example.com  
🔗 [LinkedIn](https://linkedin.com/in/markus.mildner)  
🔗 [GitHub](https://github.com/mildml)

---

## 📜 Lizenz

Dieses Projekt dient **ausschließlich zu Demonstrationszwecken** und ist unter der [MIT-Lizenz](LICENSE) veröffentlicht.

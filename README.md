# Todo App – React Frontend

Bu proje, React ve TypeScript kullanılarak geliştirilmiş bir **Todo uygulaması frontend servisidir**. Spring Boot backend ile entegre çalışır ve JWT tabanlı authentication ile güvenli bir kullanıcı deneyimi sağlar. Kullanıcılar kayıt olabilir, giriş yapabilir ve todo listelerini yönetebilir. Responsive tasarım ve modern UI ile tüm cihazlarda sorunsuz çalışır.

## Özellikler

- Kullanıcı kayıt ve giriş işlemleri (JWT ile)
- Todo CRUD işlemleri
- Responsive tasarım (desktop ve mobile)
- SweetAlert2 ile bildirimler ve onay dialogları
- Redux Toolkit ile state yönetimi
- React Router ile sayfa yönlendirmesi
- MUI ve Bootstrap kullanımı ile modern UI
- Dark/Light tema desteği

## Kullanılan Teknolojiler

- React
- TypeScript
- Redux Toolkit
- React Router DOM
- Material UI (MUI)
- Bootstrap
- SweetAlert2
- React Hook Form
- Emotion (CSS-in-JS)
- clsx (className birleştirme)
- Web Vitals

## Proje Yapısı

```text
src/
├── App.tsx                        # Kök component, AppRoutes çağrılır
├── index.tsx                      # createRoot, Redux Provider, Router, ThemeProvider, Bootstrap import
├── components/                    # UI bileşenleri
│   ├── atoms/                     # Tekil, tekrar kullanılabilir elementler (Button, Input)
│   ├── molecules/                 # Atom birleşimleri (FormRow, SearchBar, ModalContent)
│   └── organisms/                 # Büyük birleşimler (Navbar, Sidebar, TaskListTable)
├── pages/                         # Route bazlı sayfalar (Login, Register, Dashboard, Tasks)
├── routers/                       # Route tanımları ve PrivateRoute
├── store/                         # Redux Toolkit yapılandırması ve slice'lar (auth, task, ui)
├── models/                        # Backend DTO’larının birebir TypeScript karşılıkları
├── config/                        # Environment ve API endpoint sabitleri
├── utils/                         # fetch wrapper, localStorage, SweetAlert2 helper, formatlayıcılar
└── styles/                        # Tema ve global CSS
```
Kurulum ve Çalıştırma

Node.js ve npm/yarn kurulu olmalı. Bağımlılıkları yükle:
npm install
# veya
yarn install

Ortam değişkenlerini .env dosyasında tanımla:
REACT_APP_API_BASE_URL=http://localhost:9090/api/v1/dev

Uygulamayı çalıştır:
npm start
# veya
yarn start

Route Yapısı

/login → Kullanıcı giriş sayfası

/register → Kayıt sayfası

/dashboard → Ana dashboard (giriş yapılmış kullanıcı)

/tasks → Todo listesi ve CRUD işlemleri

/profile → Kullanıcı profil sayfası

* → Bilinmeyen route, login sayfasına yönlendirir

API Endpointleri

Frontend, backend REST API’sine config/restApis.ts üzerinden bağlanır.

User

create: Yeni kullanıcı oluşturur

login: Kullanıcı girişi (JWT üretir)

get: Kullanıcı bilgilerini getirir

update: Kullanıcı bilgilerini günceller

delete: Kullanıcıyı siler

Task

create: Yeni task oluşturur

update: Task bilgisini günceller

delete: Task siler

complete: Task durumunu completed yapar

get: Task detayını getirir

getAllActive: Aktif task listesini getirir

getAllCompleted: Tamamlanmış task listesini getirir

JWT Token Kullanımı: Tüm API çağrılarında header’a eklenir:
Authorization: Bearer <token>

Notlar

Navbar ve Sidebar responsive olarak drawer / permanent drawer ile çalışır.

SweetAlert2, onay ve uyarı mesajları için utils/alerts.ts üzerinden çağrılır.

Dark/Light tema styles/theme.ts üzerinden kontrol edilir.

Component yapısı atomic design prensibine uygun şekilde atoms, molecules, organisms olarak organize edilmiştir.

Backend ile iletişim fetcher.ts ve Redux slice’ları üzerinden yönetilir, token yönetimi localStorage üzerinden sağlanır.

# Personal Blog (Node.js, Express, EJS)

A small, production-minded personal blog example built with Node.js, Express and EJS. Articles are stored as JSON files in the `articles/` directory. This repository demonstrates a filesystem-backed CRUD blog with session-based admin authentication and simple validation.

Project page: https://roadmap.sh/projects/personal-blog

---

## Quick overview

- Guest pages: home (list) and article detail
- Admin pages: dashboard, add, edit, delete (session-protected)
- Article storage: `articles/{id}.json` with `id`, `title`, `content`, `date`
- Project includes modularized routes, middleware, and utilities

---

## Requirements

- Node.js 16+ (Node 18 recommended)
- npm (or yarn)

---

## Install

Clone the repository and install dependencies:

```bash
git clone <your-repo-url> personal-blog
cd personal-blog
npm install
```

If you already have the workspace files locally, run only:

```bash
npm install
```

---

## Environment variables

Create a `.env` file (or set environment variables) for production. See `.env.example` in the repo.

Important variables:

- `NODE_ENV` — `development` or `production`
- `PORT` — port the server listens on (defaults to `3000`)
- `SESSION_SECRET` — session signing secret (must be changed in production)

Example `.env` (development):

```env
NODE_ENV=development
PORT=3000
SESSION_SECRET=change-this-in-production
```

---

## Run the app

Start the server:

```bash
npm start
# or
node app.js
```

Open the app in your browser:

```
http://localhost:3000
```

Admin pages:

- Login: `http://localhost:3000/login`
- Dashboard: `http://localhost:3000/admin` (requires login)

Demo admin credentials (local/dev only):

- username: `admin`
- password: `password123`

> Important: Replace demo credentials for any real deployment. Use hashed passwords in a real user store.

---

## Project structure

```
personal-blog/
├── app.js                 # application entrypoint
├── package.json
├── articles/              # JSON files (article storage)
├── public/                # static assets (style.css)
├── views/                 # EJS templates (public, admin, partials)
├── src/                   # modular code (routes, utils, middleware)
├── ANALYSIS_REPORT.md
├── QUICKSTART.md
└── .env.example
```

---

## Article JSON format

Each article is stored as `articles/{id}.json` and must include the following fields:

```json
{
  "id": "string",
  "title": "string",
  "content": "string",
  "date": "ISO-8601 string"
}
```

Example:

```json
{
  "id": "1678886400000",
  "title": "Getting Started with Express.js",
  "content": "Full article content...",
  "date": "2023-03-16T14:30:00.000Z"
}
```

---

## Security & production recommendations

- Put secrets in environment variables and never commit them.
- Replace hardcoded admin credentials with a user store and hashed passwords (bcrypt).
- Enable `cookie.secure` and run behind HTTPS in production.
- Add CSRF protection (e.g. `csurf`) and use POST for destructive actions.
- Add rate limiting for authentication endpoints (e.g. `express-rate-limit`).
- Consider moving to a DB (SQLite/Postgres/Mongo) for scaling and reliability.

---

## Troubleshooting

- "Failed to lookup view" errors: check `views/` layout and confirm files exist under `views/public` or `views/admin`.
- Articles not showing: ensure `articles/` directory exists and each file contains valid JSON with required fields.

---

## Contributing

Contributions are welcome. Suggested workflow:

1. Fork the repository
2. Create a feature branch
3. Submit a pull request

Small improvements to consider:

- Add automated tests (Jest + Supertest)
- Add CSRF and rate limiting for security
- Replace demo auth with secure user management

---

Project page: https://roadmap.sh/projects/personal-blog
# Proyek Personal Blog Sederhana dengan Node.js, Express, dan EJS

Repositori ini berisi panduan langkah demi langkah untuk membuat aplikasi blog personal sederhana menggunakan Node.js, Express.js, dan EJS sebagai templating engine. Penyimpanan data artikel menggunakan sistem file (filesystem) dalam format JSON, menjadikannya proyek yang bagus untuk memahami dasar-dasar backend Node.js tanpa memerlukan database.

##  Daftar Fitur

### Fitur Publik (Guest)
- **Home Page**: Menampilkan daftar semua artikel yang telah dipublikasikan.
- **Halaman Artikel**: Menampilkan konten lengkap dari satu artikel beserta tanggal publikasinya.

### Fitur Admin (Private/Memerlukan Login)
- **Dashboard**: Menampilkan daftar semua artikel dengan tombol `Tambah`, `Edit`, dan `Hapus`.
- **Halaman Tambah Artikel**: Form untuk membuat artikel baru (judul, konten).
- **Halaman Edit Artikel**: Form untuk memperbarui artikel yang sudah ada.
- **Hapus Artikel**: Fungsi untuk menghapus file artikel secara permanen.
- **Login/Logout**: Sistem otentikasi sederhana berbasis sesi (session-based).

---

## 💻 Teknologi yang Digunakan
- **Backend**: Node.js, Express.js
- **Templating Engine**: EJS (Embedded JavaScript)
- **Penyimpanan**: Filesystem (modul `fs` Node.js)
- **Otentikasi**: express-session
- **Parser**: express.json() & express.urlencoded() (built-in di Express)

---

## 📂 Struktur Folder Proyek

```
personal-blog/
├── articles/               # Folder untuk menyimpan file JSON artikel
│   ├── article1.json
│   └── article2.json
├── views/                  # Folder untuk file EJS
│   ├── partials/           # (Opsional) Untuk header/footer
│   │   ├── header.ejs
│   │   └── footer.ejs
│   ├── public/             # Halaman untuk guest
│   │   ├── home.ejs
│   │   └── article.ejs
│   └── admin/              # Halaman untuk admin
│       ├── dashboard.ejs
│       ├── login.ejs
│       ├── add-article.ejs
│       └── edit-article.ejs
├── public/                 # (Opsional) Untuk file statis seperti CSS/JS
│   └── styles.css
├── app.js                  # File utama aplikasi Express
└── package.json
```

---

## 🚀 Instalasi dan Persiapan

#### 1. Persiapan Environment
- Pastikan **Node.js** sudah terinstal di sistem Anda. Anda bisa mengunduhnya dari [nodejs.org](https://nodejs.org/).

#### 2. Setup Proyek
- Buat folder baru untuk proyek Anda:
  ```bash
  mkdir personal-blog
  cd personal-blog
  ```
- Inisialisasi proyek Node.js:
  ```bash
  npm init -y
  ```

#### 3. Instalasi Dependencies
- Instal semua paket yang dibutuhkan:
  ```bash
  npm install express ejs express-session
  ```

#### 4. Buat Folder Penyimpanan
- Buat folder `articles` untuk menyimpan file-file artikel:
  ```bash
  mkdir articles
  ```
- Buat juga folder `views` dan `public` jika diperlukan.

---

## ▶️ Cara Menjalankan Aplikasi

- Jalankan server dengan perintah:
  ```bash
  node app.js
  ```
- Buka browser dan akses `http://localhost:3000`.

---

## API dan Routes

Berikut adalah penjelasan untuk setiap route yang akan kita buat.

### Guest Routes

| Method | URL               | Deskripsi                               | View yang Digunakan   |
|--------|-------------------|-----------------------------------------|-----------------------|
| `GET`    | `/`               | Menampilkan semua artikel (Home Page).  | `views/public/home.ejs`   |
| `GET`    | `/articles/:id`   | Menampilkan detail satu artikel.        | `views/public/article.ejs`|

### Admin Routes

| Method | URL                  | Deskripsi                                        | View yang Digunakan       | Keterangan          |
|--------|----------------------|--------------------------------------------------|---------------------------|---------------------|
| `GET`    | `/login`             | Menampilkan halaman login.                       | `views/admin/login.ejs`   | -                   |
| `POST`   | `/login`             | Memproses data login dan membuat sesi.           | -                         | Redirect ke `/admin`|
| `GET`    | `/logout`            | Menghapus sesi dan logout.                       | -                         | Redirect ke `/login`|
| `GET`    | `/admin`             | Dashboard admin, menampilkan semua artikel.      | `views/admin/dashboard.ejs` | Memerlukan login    |
| `GET`    | `/admin/add`         | Menampilkan form untuk menambah artikel baru.    | `views/admin/add-article.ejs`| Memerlukan login    |
| `POST`   | `/admin/add`         | Menyimpan artikel baru ke filesystem.            | -                         | Redirect ke `/admin`|
| `GET`    | `/admin/edit/:id`    | Menampilkan form edit untuk artikel tertentu.    | `views/admin/edit-article.ejs`| Memerlukan login    |
| `POST`   | `/admin/edit/:id`    | Memperbarui artikel yang sudah ada.              | -                         | Redirect ke `/admin`|
| `GET`    | `/admin/delete/:id`  | Menghapus artikel dari filesystem.               | -                         | Redirect ke `/admin`|

---

## 📄 Skema File Artikel (JSON)

Setiap artikel disimpan sebagai file `.json` terpisah di dalam folder `/articles`. Nama file bisa menggunakan ID unik (misal: `1678886400000.json`).

**Struktur JSON:**
```json
{
  "id": "string",
  "title": "string",
  "content": "string",
  "date": "ISO-8601 string"
}
```

- **id**: ID unik untuk artikel, bisa berupa timestamp atau UUID.
- **title**: Judul artikel.
- **content**: Isi artikel, bisa berupa teks biasa atau HTML.
- **date**: Tanggal publikasi dalam format ISO.

**Contoh file `1678886400000.json`:**
```json
{
  "id": "1678886400000",
  "title": "Belajar Node.js itu Menyenangkan",
  "content": "Ini adalah konten dari artikel pertama saya. Node.js adalah platform yang kuat untuk membangun aplikasi web.",
  "date": "2023-03-15T12:00:00.000Z"
}
```

---

## 🛠️ Langkah-Langkah Implementasi (Step-by-Step)

### 1. Setup Express dan EJS

Buat file `app.js` dan konfigurasikan Express, EJS, dan session.

**`app.js`**
```javascript
const express = require('express');
const session = require('express-session');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Konfigurasi EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
    secret: 'your-secret-key', // Ganti dengan secret key yang aman
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false } // Set 'true' jika menggunakan HTTPS
}));

// Hardcode user untuk otentikasi
const ADMIN_USER = {
    username: 'admin',
    password: 'password123'
};

// Middleware untuk proteksi route admin
function requireLogin(req, res, next) {
    if (req.session.loggedin) {
        next();
    } else {
        res.redirect('/login');
    }
}

// Routes akan ditambahkan di sini...


app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});
```

### 2. Implementasi Guest Routes

Tambahkan route ini di `app.js` untuk fitur publik.

**`app.js` (lanjutan)**
```javascript
// Guest Routes

// Home Page - Menampilkan semua artikel
app.get('/', (req, res) => {
    const articlesDir = path.join(__dirname, 'articles');
    fs.readdir(articlesDir, (err, files) => {
        if (err) {
            return res.status(500).send("Gagal membaca direktori artikel.");
        }
        
        const articles = files.map(file => {
            const content = fs.readFileSync(path.join(articlesDir, file), 'utf8');
            return JSON.parse(content);
        }).sort((a, b) => new Date(b.date) - new Date(a.date)); // Urutkan dari terbaru
        
        res.render('public/home', { articles });
    });
});

// Article Page - Menampilkan satu artikel
app.get('/articles/:id', (req, res) => {
    const articlePath = path.join(__dirname, 'articles', `${req.params.id}.json`);
    fs.readFile(articlePath, 'utf8', (err, data) => {
        if (err) {
            return res.status(404).send("Artikel tidak ditemukan.");
        }
        const article = JSON.parse(data);
        res.render('public/article', { article });
    });
});
```

### 3. Implementasi Login & Logout

Tambahkan route ini di `app.js` untuk otentikasi.

**`app.js` (lanjutan)**
```javascript
// Login & Logout Routes

// Halaman login
app.get('/login', (req, res) => {
    res.render('admin/login');
});

// Proses login
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    if (username === ADMIN_USER.username && password === ADMIN_USER.password) {
        req.session.loggedin = true;
        req.session.username = username;
        res.redirect('/admin');
    } else {
        res.send('Username atau Password salah!');
    }
});

// Proses logout
app.get('/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) {
            return res.redirect('/admin');
        }
        res.clearCookie('connect.sid');
        res.redirect('/login');
    });
});
```

### 4. Implementasi Admin Routes (CRUD)

Tambahkan route ini di `app.js` dan gunakan middleware `requireLogin`.

**`app.js` (lanjutan)**
```javascript
const articlesDir = path.join(__dirname, 'articles');

// Admin Dashboard
app.get('/admin', requireLogin, (req, res) => {
    fs.readdir(articlesDir, (err, files) => {
        if (err) return res.status(500).send("Error");
        
        const articles = files.map(file => {
            const content = fs.readFileSync(path.join(articlesDir, file), 'utf8');
            return JSON.parse(content);
        }).sort((a, b) => new Date(b.date) - new Date(a.date));
        
        res.render('admin/dashboard', { articles });
    });
});

// Halaman tambah artikel
app.get('/admin/add', requireLogin, (req, res) => {
    res.render('admin/add-article');
});

// Proses tambah artikel (CREATE)
app.post('/admin/add', requireLogin, (req, res) => {
    const { title, content } = req.body;
    const id = Date.now().toString();
    const newArticle = {
        id,
        title,
        content,
        date: new Date().toISOString()
    };
    
    fs.writeFile(path.join(articlesDir, `${id}.json`), JSON.stringify(newArticle, null, 2), err => {
        if (err) return res.status(500).send("Gagal menyimpan artikel.");
        res.redirect('/admin');
    });
});

// Halaman edit artikel
app.get('/admin/edit/:id', requireLogin, (req, res) => {
    const articlePath = path.join(articlesDir, `${req.params.id}.json`);
    fs.readFile(articlePath, 'utf8', (err, data) => {
        if (err) return res.status(404).send("Artikel tidak ditemukan.");
        const article = JSON.parse(data);
        res.render('admin/edit-article', { article });
    });
});

// Proses edit artikel (UPDATE)
app.post('/admin/edit/:id', requireLogin, (req, res) => {
    const { title, content } = req.body;
    const articlePath = path.join(articlesDir, `${req.params.id}.json`);
    
    fs.readFile(articlePath, 'utf8', (err, data) => {
        if (err) return res.status(404).send("Artikel tidak ditemukan.");
        
        const article = JSON.parse(data);
        article.title = title;
        article.content = content;
        
        fs.writeFile(articlePath, JSON.stringify(article, null, 2), err => {
            if (err) return res.status(500).send("Gagal memperbarui artikel.");
            res.redirect('/admin');
        });
    });
});

// Proses hapus artikel (DELETE)
app.get('/admin/delete/:id', requireLogin, (req, res) => {
    const articlePath = path.join(articlesDir, `${req.params.id}.json`);
    fs.unlink(articlePath, err => {
        if (err) return res.status(500).send("Gagal menghapus artikel.");
        res.redirect('/admin');
    });
});
```

### 5. Implementasi Views (EJS)

Berikut adalah contoh skeleton untuk file-file EJS.

**`views/public/home.ejs`**
```html
<!DOCTYPE html>
<html>
<head>
    <title>My Personal Blog</title>
</head>
<body>
    <h1>Selamat Datang di Blog Saya</h1>
    <% articles.forEach(article => { %>
        <div>
            <h2><a href="/articles/<%= article.id %>"><%= article.title %></a></h2>
            <p>Dipublikasikan pada: <%= new Date(article.date).toLocaleDateString() %></p>
        </div>
    <% }) %>
</body>
</html>
```

**`views/public/article.ejs`**
```html
<!DOCTYPE html>
<html>
<head>
    <title><%= article.title %></title>
</head>
<body>
    <h1><%= article.title %></h1>
    <p>Dipublikasikan pada: <%= new Date(article.date).toLocaleDateString() %></p>
    <div><%- article.content %></div>
    <a href="/">Kembali ke Home</a>
</body>
</html>
```

**`views/admin/login.ejs`**
```html
<!DOCTYPE html>
<html>
<head>
    <title>Admin Login</title>
</head>
<body>
    <h1>Login Admin</h1>
    <form action="/login" method="POST">
        <input type="text" name="username" placeholder="Username" required>
        <input type="password" name="password" placeholder="Password" required>
        <button type="submit">Login</button>
    </form>
</body>
</html>
```

**`views/admin/dashboard.ejs`**
```html
<!DOCTYPE html>
<html>
<head>
    <title>Admin Dashboard</title>
</head>
<body>
    <h1>Dashboard</h1>
    <a href="/admin/add">Tambah Artikel Baru</a> | <a href="/logout">Logout</a>
    <hr>
    <h2>Daftar Artikel</h2>
    <ul>
        <% articles.forEach(article => { %>
            <li>
                <%= article.title %>
                [<a href="/admin/edit/<%= article.id %>">Edit</a>]
                [<a href="/admin/delete/<%= article.id %>" onclick="return confirm('Yakin ingin menghapus?')">Hapus</a>]
            </li>
        <% }) %>
    </ul>
</body>
</html>
```

**`views/admin/add-article.ejs`**
```html
<!DOCTYPE html>
<html>
<head>
    <title>Tambah Artikel</title>
</head>
<body>
    <h1>Tambah Artikel Baru</h1>
    <form action="/admin/add" method="POST">
        <input type="text" name="title" placeholder="Judul Artikel" required size="50"><br><br>
        <textarea name="content" rows="10" cols="80" placeholder="Konten Artikel"></textarea><br><br>
        <button type="submit">Simpan</button>
    </form>
</body>
</html>
```

**`views/admin/edit-article.ejs`**
```html
<!DOCTYPE html>
<html>
<head>
    <title>Edit Artikel</title>
</head>
<body>
    <h1>Edit Artikel: <%= article.title %></h1>
    <form action="/admin/edit/<%= article.id %>" method="POST">
        <input type="text" name="title" value="<%= article.title %>" required size="50"><br><br>
        <textarea name="content" rows="10" cols="80"><%= article.content %></textarea><br><br>
        <button type="submit">Update</button>
    </form>
</body>
</html>
```

---

## 🌟 Next Improvements
Setelah fondasi ini selesai, Anda bisa mengembangkan proyek ini lebih lanjut dengan:
1.  **Menggunakan Database**: Ganti penyimpanan filesystem dengan database seperti MongoDB, PostgreSQL, atau MySQL untuk skalabilitas yang lebih baik.
2.  **Editor WYSIWYG**: Tambahkan editor teks seperti TinyMCE atau CKEditor di form admin untuk memudahkan penulisan konten.
3.  **Manajemen User**: Buat sistem manajemen user yang lebih kompleks (registrasi, peran, dll).
4.  **File Uploads**: Izinkan admin mengunggah gambar untuk artikel.
5.  **Kategori & Tag**: Tambahkan taksonomi untuk mengorganisir artikel.
6.  **Fitur Komentar**: Izinkan pengunjung memberikan komentar pada artikel.
7.  **Paginasi**: Terapkan paginasi di halaman utama jika artikel sudah sangat banyak.
8.  **REST API**: Pisahkan backend menjadi REST API dan gunakan frontend framework seperti React/Vue.js untuk tampilan.

---

## 📜 Lisensi

Proyek ini dilisensikan di bawah **MIT License**. Lihat file `LICENSE` untuk detailnya.

```
MIT License

Copyright (c) 2023 [Your Name]

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

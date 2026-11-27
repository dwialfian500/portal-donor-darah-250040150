// Kunci Web Storage
const STORAGE_KEYS = {
  PARTICIPANTS: "donor_darah_participants_v1",
  SESSION: "donor_darah_demo_session_v1",
};

// Kredensial Demo Simulasi (Hanya untuk pembelajaran sisi klien)
const DEMO_USERS = [
  {
    email: "peserta.donor@kampus.ac.id",
    password: "Donor2026!",
    name: "Peserta Donor Kampus",
    identityNumber: "250040999",
  },
  {
    email: "dwialfian@kampus.ac.id",
    password: "Kampus250040150",
    name: "Dwi Alfian Ferdiansah",
    identityNumber: "250040150",
  },
];

// Data Awal Pendaftar Contoh
const INITIAL_PARTICIPANTS = [
  {
    queueNumber: "DD-001",
    fullName: "Dwi Alfian Ferdiansah",
    identityNumber: "250040150",
    category: "Mahasiswa",
    bloodType: "O+",
    arrivalSchedule: "Sesi 1 (08.00 - 09.30 WITA)",
    phone: "081234567890",
    email: "dwialfian@kampus.ac.id",
  },
  {
    queueNumber: "DD-002",
    fullName: "Putu Ayu Wulandari",
    identityNumber: "250040112",
    category: "Mahasiswa",
    bloodType: "A+",
    arrivalSchedule: "Sesi 2 (09.30 - 11.00 WITA)",
    phone: "082144556677",
    email: "ayuwulandari@kampus.ac.id",
  },
];

// Membaca dan Menyimpan Data Pendaftar di localStorage
const getParticipants = () => {
  const raw = localStorage.getItem(STORAGE_KEYS.PARTICIPANTS);
  if (!raw) {
    localStorage.setItem(STORAGE_KEYS.PARTICIPANTS, JSON.stringify(INITIAL_PARTICIPANTS));
    return [...INITIAL_PARTICIPANTS];
  }
  try {
    return JSON.parse(raw);
  } catch {
    return [...INITIAL_PARTICIPANTS];
  }
};

const saveParticipants = (list) => {
  localStorage.setItem(STORAGE_KEYS.PARTICIPANTS, JSON.stringify(list));
};

// Sensor sebagian nomor kontak pada tabel publik
const maskPhone = (phone) => {
  if (phone.length < 7) return phone;
  return `${phone.slice(0, 4)}****${phone.slice(-3)}`;
};

// Render Tabel Peserta
const renderParticipantsTable = (scheduleFilter = "ALL") => {
  const tbody = document.getElementById("participantsTableBody");
  const participants = getParticipants();
  const filtered =
    scheduleFilter === "ALL"
      ? participants
      : participants.filter((item) => item.arrivalSchedule === scheduleFilter);

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" style="text-align:center; color:#64748b;">
          Belum ada peserta terdaftar pada sesi kedatangan ini.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = filtered
    .map(
      (p) => `
      <tr>
        <td><strong>${p.queueNumber}</strong></td>
        <td>${p.fullName}</td>
        <td>${p.category}</td>
        <td>${p.bloodType}</td>
        <td>${p.arrivalSchedule}</td>
        <td>${maskPhone(p.phone)} &bull; ${p.email}</td>
      </tr>
    `
    )
    .join("");
};

// Validasi Form Pendaftaran (Variasi Khusus NIM 250040150: Jadwal Kedatangan & Pengingat Data Kontak)
const validateRegistrationForm = (data) => {
  const errors = {};
  const phoneRegex = /^(08|\+628)[0-9]{8,11}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!data.fullName || data.fullName.trim().length < 3) {
    errors.fullName = "Nama lengkap wajib diisi minimal 3 karakter.";
  }

  if (!data.identityNumber || !/^[0-9]{6,16}$/.test(data.identityNumber.trim())) {
    errors.identityNumber = "NIM atau NIK wajib berupa angka (6–16 digit).";
  }

  if (!data.category) {
    errors.participantCategory = "Silakan pilih kategori peserta.";
  }

  if (!data.bloodType) {
    errors.bloodType = "Silakan pilih golongan darah Anda.";
  }

  if (!data.arrivalSchedule) {
    errors.arrivalSchedule = "Jadwal kedatangan wajib dipilih sebelum mendaftar.";
  }

  if (!data.phone || !phoneRegex.test(data.phone.trim())) {
    errors.phone =
      "Nomor WhatsApp/HP tidak valid. Mohon isi nomor aktif yang benar (contoh: 081234567890) agar konfirmasi jadwal dapat dikirim.";
  }

  if (!data.email || !emailRegex.test(data.email.trim())) {
    errors.email =
      "Format email belum benar. Pastikan alamat email aktif ditulis dengan tepat untuk menerima tiket kedatangan.";
  }

  if (!data.healthConfirm) {
    errors.healthConfirm =
      "Centang pernyataan kesehatan dan pastikan kembali data kontak Anda sudah benar.";
  }

  return errors;
};

const clearFieldErrors = () => {
  document.querySelectorAll(".error-msg").forEach((el) => {
    el.textContent = "";
  });
};

const showFieldErrors = (errors) => {
  Object.entries(errors).forEach(([field, message]) => {
    const errEl = document.getElementById(`err-${field}`);
    if (errEl) errEl.textContent = message;
  });
};

// Simulasi Proses Login Asinkron dengan async/await
const simulateAsyncLogin = async (email, password) => {
  await new Promise((resolve) => setTimeout(resolve, 750));

  const matchedUser = DEMO_USERS.find(
    (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
  );

  if (!matchedUser) {
    throw new Error("Email atau kata sandi demo tidak sesuai. Periksa kembali kredensial demo di atas.");
  }

  const dummyToken = `DUMMY-TOKEN-${btoa(`${matchedUser.email}:${Date.now()}`).slice(0, 28)}`;

  return {
    token: dummyToken,
    user: {
      name: matchedUser.name,
      email: matchedUser.email,
      identityNumber: matchedUser.identityNumber,
      loginAt: new Date().toLocaleString("id-ID"),
    },
  };
};

// Memperbarui Tampilan Dashboard Peserta berdasarkan sessionStorage & localStorage
const updateSessionUI = () => {
  const noSessionView = document.getElementById("noSessionView");
  const activeSessionView = document.getElementById("activeSessionView");
  const rawSession = sessionStorage.getItem(STORAGE_KEYS.SESSION);

  if (!rawSession) {
    noSessionView.classList.remove("hidden");
    activeSessionView.classList.add("hidden");
    return;
  }

  try {
    const session = JSON.parse(rawSession);
    noSessionView.classList.add("hidden");
    activeSessionView.classList.remove("hidden");

    document.getElementById("userDisplayName").textContent = session.user.name;
    document.getElementById("userDisplayEmail").textContent = `${session.user.email} • Login: ${session.user.loginAt}`;
    document.getElementById("sessionTokenDisplay").textContent = session.token;

    // Cari data pendaftaran milik user login di localStorage
    const participants = getParticipants();
    const myReg = participants.find(
      (p) => p.email.toLowerCase() === session.user.email.toLowerCase()
    );

    const summaryBox = document.getElementById("userRegistrationSummary");
    if (myReg) {
      summaryBox.innerHTML = `
        <strong>Status Tiket Pendaftaran Donor Darah Anda:</strong>
        <p style="margin-top:0.4rem;">
          Nomor Antrean: <strong>${myReg.queueNumber}</strong><br />
          Jadwal Kedatangan: <strong>${myReg.arrivalSchedule}</strong><br />
          Golongan Darah: <strong>${myReg.bloodType}</strong><br />
          Kontak Terdaftar: <strong>${myReg.phone}</strong> (${myReg.email})
        </p>
      `;
    } else {
      summaryBox.innerHTML = `
        <strong>Belum Ada Data Pendaftaran untuk Akun Ini</strong>
        <p style="margin-top:0.35rem;">
          Silakan isi formulir pendaftaran di atas menggunakan email <code>${session.user.email}</code> agar jadwal kedatangan Anda muncul di dashboard ini.
        </p>
      `;
    }
  } catch {
    sessionStorage.removeItem(STORAGE_KEYS.SESSION);
    noSessionView.classList.remove("hidden");
    activeSessionView.classList.add("hidden");
  }
};

// Audio Panduan Persiapan Sederhana menggunakan Web Audio API (tanpa dependensi eksternal)
const playPreparationTone = () => {
  const statusEl = document.getElementById("audioStatus");
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.08, ctx.currentTime + idx * 0.22);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.22 + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.22);
      osc.stop(ctx.currentTime + idx * 0.22 + 0.21);
    });
    statusEl.textContent =
      "Pengingat aktif: Pastikan sarapan bergizi, cukup minum air putih, dan isi kontak yang benar!";
  } catch {
    statusEl.textContent =
      "Pengingat: Pastikan sarapan bergizi, cukup minum air putih, dan isi kontak yang benar!";
  }
};

// Inisialisasi Event Listener saat DOM Siap
document.addEventListener("DOMContentLoaded", () => {
  renderParticipantsTable();
  updateSessionUI();

  // Audio tombol panduan
  document.getElementById("btnPlayGuide").addEventListener("click", playPreparationTone);

  // Filter jadwal pada tabel
  document.getElementById("filterSchedule").addEventListener("change", (e) => {
    renderParticipantsTable(e.target.value);
  });

  // Submit Form Pendaftaran
  const regForm = document.getElementById("registrationForm");
  const formFeedback = document.getElementById("formFeedback");

  regForm.addEventListener("submit", (e) => {
    e.preventDefault();
    clearFieldErrors();
    formFeedback.className = "feedback-banner";
    formFeedback.textContent = "";

    const formData = {
      fullName: document.getElementById("fullName").value,
      identityNumber: document.getElementById("identityNumber").value,
      category: document.getElementById("participantCategory").value,
      bloodType: document.getElementById("bloodType").value,
      arrivalSchedule: document.getElementById("arrivalSchedule").value,
      phone: document.getElementById("phone").value,
      email: document.getElementById("email").value,
      healthConfirm: document.getElementById("healthConfirm").checked,
    };

    const errors = validateRegistrationForm(formData);
    if (Object.keys(errors).length > 0) {
      showFieldErrors(errors);
      formFeedback.className = "feedback-banner error";
      formFeedback.textContent =
        "Pendaftaran belum dapat diproses. Periksa kembali kolom yang bertanda merah dan pastikan data kontak (WhatsApp & Email) sudah benar.";
      return;
    }

    const participants = getParticipants();
    const nextNumber = `DD-${String(participants.length + 1).padStart(3, "0")}`;

    const newParticipant = {
      queueNumber: nextNumber,
      fullName: formData.fullName.trim(),
      identityNumber: formData.identityNumber.trim(),
      category: formData.category,
      bloodType: formData.bloodType,
      arrivalSchedule: formData.arrivalSchedule,
      phone: formData.phone.trim(),
      email: formData.email.trim(),
    };

    participants.push(newParticipant);
    saveParticipants(participants);

    renderParticipantsTable(document.getElementById("filterSchedule").value);
    updateSessionUI();

    formFeedback.className = "feedback-banner success";
    formFeedback.textContent = `Pendaftaran berhasil! Nomor antrean Anda ${nextNumber} untuk ${newParticipant.arrivalSchedule}. Konfirmasi akan dikirim ke ${newParticipant.phone} dan ${newParticipant.email} — pastikan kontak tersebut aktif.`;
    regForm.reset();
  });

  // Submit Form Login Simulasi
  const loginForm = document.getElementById("loginForm");
  const loginFeedback = document.getElementById("loginFeedback");
  const btnLogin = document.getElementById("btnLogin");

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    loginFeedback.className = "feedback-banner";
    loginFeedback.textContent = "";

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    if (!email.trim() || !password.trim()) {
      loginFeedback.className = "feedback-banner error";
      loginFeedback.textContent = "Email dan kata sandi demo wajib diisi.";
      return;
    }

    btnLogin.disabled = true;
    btnLogin.textContent = "Memverifikasi Sesi...";

    try {
      const sessionData = await simulateAsyncLogin(email, password);
      sessionStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(sessionData));
      loginFeedback.className = "feedback-banner success";
      loginFeedback.textContent = `Login berhasil! Selamat datang, ${sessionData.user.name}.`;
      loginForm.reset();
      updateSessionUI();
    } catch (err) {
      loginFeedback.className = "feedback-banner error";
      loginFeedback.textContent = err.message;
    } finally {
      btnLogin.disabled = false;
      btnLogin.textContent = "Masuk (Simulasi Async)";
    }
  });

  // Logout
  document.getElementById("btnLogout").addEventListener("click", () => {
    sessionStorage.removeItem(STORAGE_KEYS.SESSION);
    loginFeedback.className = "feedback-banner success";
    loginFeedback.textContent = "Anda telah berhasil logout. Sesi token dummy telah dihapus.";
    updateSessionUI();
  });
});

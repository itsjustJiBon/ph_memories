const anggota = {
    'Sekre1': 'infokan1mamasSolo',
    'Sekre2': 'langgengterussamaPakRT',
    'Bendahara2': 'titipsalambuatBapaBaru',
    'agus_pp': 'terimakasih22'
  };
  
  // Tangani form login
  document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
  
    const id = document.getElementById('idInput').value.trim();
    const pass = document.getElementById('passwordInput').value.trim();
  
    if (anggota[id] && anggota[id] === pass) {
      // ✅ Login berhasil: simpan ID lalu pindah ke video.html
      sessionStorage.setItem('userId', id); // disimpan agar bisa dibaca di halaman 3
      window.location.href = 'video.html';
    } else {
      alert('ID atau Password salah. Silakan coba lagi.');
    }
  });
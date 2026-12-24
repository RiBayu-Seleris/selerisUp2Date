<script setup>
import loadingAnimation from "@/assets/images/loading.webm";

import loadingAnimationSafari from "@/assets/images/loading.mov";
import { useRoute, useRouter } from "vue-router";
import {
  onMounted,
  onUnmounted,
  ref,
  computed,
  watch,
  nextTick,
  provide,
} from "vue";
import AOS from "aos";
import { useScrollStore } from "@/stores/scroll";
import { useThemeStore } from "@/stores/theme";
import { useLanguageStore } from "@/stores/language";
import { usePageLoadingStore } from "@/stores/pageLoading";
import {
  pasangSmoothScroll,
  hentikanSmoothScroll,
  jalankanSmoothScroll,
  copotSmoothScroll,
} from "@/utils/smoothScroll";
import { useSidebarStore } from "@/stores/sidebar";
import { isLightProductUrl } from "@/Data/ProductLandingPages";

import Navbar from "@/components/Navbar.vue";
import GestureScroll from "@/components/GestureScroll.vue";
// import NavbarScroll from "@/components/NavbarScroll.vue";
import Sidebar from "@/components/Sidebar.vue";
import Touch from "@/components/Touch.vue";
import Footer from "@/components/Footer.vue";
import ScrollTopButton from "@/components/reusable/ScrollTopButton.vue";

// Import Swiper CSS
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import axios from "axios";

// Store & route
const dotLazyLoading = 4;
const themeStore = useThemeStore();
const languageStore = useLanguageStore();
const pageLoading = usePageLoadingStore();
const route = useRoute();
const router = useRouter();
const scrollStore = useScrollStore();

const isTooltipOpen = ref(false);
const sidebarStore = useSidebarStore();

// Loading control
const isLoad = ref(false);

const KUNCI_VIDEO_PERNAH_DIMUAT = "seleris:loading-video-pernah-dimuat";

const pernahDimuat = (() => {
  try {
    return localStorage.getItem(KUNCI_VIDEO_PERNAH_DIMUAT) === "1";
  } catch {
    return false; // localStorage diblokir (mode penyamaran)
  }
})();

// Kunjungan berulang: langsung true, jadi gambar PERTAMA sudah tampil penuh.
const animasiLoadingSiap = ref(pernahDimuat);

const tandaiAnimasiSiap = () => {
  animasiLoadingSiap.value = true;
  try {
    localStorage.setItem(KUNCI_VIDEO_PERNAH_DIMUAT, "1");
  } catch {}
};

// Pengaman: kalau kejadian "siap diputar" tidak pernah terkirim (mis. browser
// menolak memutar otomatis), videonya tetap ditampilkan setelah 0,6 detik.
setTimeout(tandaiAnimasiSiap, 600);

// Membuka dibuat lebih lambat daripada menutup: menutup terasa seperti
// keputusan (cepat, tegas), membuka terasa seperti persembahan (perlahan).
// Angka-angka ini HARUS sama dengan duration-[...] di template.

const garisTumbuh = ref(false);

const sisiSirkuit = ref(0);
const jariLingkaran = ref(85);

const hitungSirkuit = () => {
  sisiSirkuit.value = Math.max(window.innerWidth, window.innerHeight);
  const lebar = window.innerWidth;
  // Harus sama dengan setengah ukuran piringan logo: 170 / 240 / 280 px
  jariLingkaran.value = lebar >= 1024 ? 140 : lebar >= 768 ? 120 : 85;
};

const lintasanSirkuit = computed(() => {
  const sisi = sisiSirkuit.value;
  const t = sisi / 2;
  const r = jariLingkaran.value;
  return [
    `M ${t} 0 L ${t} ${t - r}`,
    `M ${t} ${t + r} L ${t} ${sisi}`,
    `M ${t} ${t - r} A ${r} ${r} 0 1 1 ${t} ${t + r} A ${r} ${r} 0 1 1 ${t} ${t - r}`,
  ].join(" ");
});

const jalurCahaya = computed(() => {
  const sisi = sisiSirkuit.value;
  const t = sisi / 2;
  const r = jariLingkaran.value;
  const masuk = `M ${t} 0 L ${t} ${t - r}`;
  const keluar = `L ${t} ${sisi}`;
  return [
    `${masuk} A ${r} ${r} 0 0 1 ${t} ${t + r} ${keluar}`,
    `${masuk} A ${r} ${r} 0 0 0 ${t} ${t + r} ${keluar}`,
  ];
});

const cahayaJalan = ref(false);

const mulaiCahaya = () => {
  cahayaJalan.value = false;
  // Dua langkah: lepas kelasnya dulu sampai benar-benar tergambar, baru
  // pasang lagi. Kalau langsung diubah false lalu true dalam satu tarikan,
  // browser tidak pernah melihat keadaan "tanpa kelas" dan animasinya
  // meneruskan yang lama, bukan mengulang.
  nextTick(() => {
    requestAnimationFrame(() => {
      cahayaJalan.value = true;
    });
  });
};

const JEDA_DAUN_MS = 70;
const DURASI_BUKA_MS = 1100 + JEDA_DAUN_MS;
const DURASI_TUTUP_MS = 700 + JEDA_DAUN_MS;
const gerbangTampil = ref(true);
const gerbangMembuka = ref(false);
const datangDariGerbangTerang = document.documentElement.classList.contains(
  "gerbang-dari-terang",
);
const datangDariGerbangGelap =
  document.documentElement.classList.contains("gerbang-dari-gelap");
const temaGelapTersimpan =
  localStorage.getItem("isDark") === "true" &&
  !window.location.pathname.startsWith("/product");
const gelapSudahDisebarSitusLain = datangDariGerbangGelap && temaGelapTersimpan;
const gerbangGelap = ref(
  datangDariGerbangGelap || (temaGelapTersimpan && !datangDariGerbangTerang),
);
const gerbangMemutih = ref(false);
const gerbangMenggelap = ref(false);
const piringanTertunda = ref(false);
const gerbangTampakGelap = computed(
  () => gerbangGelap.value && !gerbangMemutih.value && !piringanTertunda.value,
);
const DURASI_PUTIH_MS = 1100;
const DURASI_GELAP_MS = 1100;
const PIRINGAN_GELAP_MS = 700;
let penghitungWarna = null;
let penghitungPiringan = null;
let penghitungGerbang = null;

let scrollRafId = null;
const handleScroll = () => {
  if (scrollRafId) return;
  scrollRafId = requestAnimationFrame(() => {
    scrollStore.updateScroll();
    scrollRafId = null;
  });
};

const toggleTooltip = () => {
  isTooltipOpen.value = !isTooltipOpen.value;
};

// Dark mode exception
const halamanTerangSaja = (path) => path.startsWith("/product");

function updateDarkMode() {
  const html = document.documentElement;
  const isLightOnlyPage = halamanTerangSaja(
    route.matched.length ? route.path : window.location.pathname,
  );
  html.classList.toggle("dark", !isLightOnlyPage && themeStore.isDark);
}

// Halaman standalone (tanpa navbar, footer, touch, loading)
const standaloneRoutes = [
  "/test-embed",
  "/chatbot",
  "/chatbot2",
  "/face-tracking",
];

const isStandaloneRoute = computed(() => standaloneRoutes.includes(route.path));

// Waktu minimum layar loading tampil.
// Saat pindah halaman angkanya jauh lebih pendek, karena gerbangnya sudah
// terlihat lebih dulu selama 0,7 detik saat menutup. Kalau tetap 2 detik,
// satu perpindahan halaman jadi 2,8 detik hanya untuk menunggu.
const MIN_LOADING_MS = 2000; // muat pertama / refresh
// Pindah halaman. Angkanya harus cukup supaya keadaan TERKUNCI sempat
// terbaca: palang selesai melintang pada 400 + 300 = 700 ms, jadi 1200 ms
// menyisakan setengah detik dalam keadaan terkunci sebelum dibuka lagi.
const MIN_LOADING_PINDAH_MS = 1200;
const MIN_LOADING_SETELAH_SEBAR_GELAP_MS =
  MIN_LOADING_PINDAH_MS - DURASI_GELAP_MS;

// Menandai bahwa gerbang baru saja ditutup oleh perpindahan halaman, supaya
// mulaiLayarLoading() tahu harus memakai waktu minimum yang mana.
let baruDitutupUntukPindah = false;
const MAX_LOADING_MS = 10000; // pengaman: jangan sampai tertahan selamanya

const pilihWaktuMinimum = () => {
  if (baruDitutupUntukPindah) return MIN_LOADING_PINDAH_MS;
  if (gelapSudahDisebarSitusLain) return MIN_LOADING_SETELAH_SEBAR_GELAP_MS;
  if (datangDariGerbangTerang || datangDariGerbangGelap) {
    return MIN_LOADING_PINDAH_MS;
  }
  return MIN_LOADING_MS;
};

const waktuMinimumLewat = ref(false);
const ruteAwalTergambar = ref(false);
let penghitungMinimum = null;
let penghitungMaksimum = null;

const cobaTutupLayarLoading = () => {
  if (
    waktuMinimumLewat.value &&
    ruteAwalTergambar.value &&
    pageLoading.pending === 0
  ) {
    clearTimeout(penghitungMaksimum);
    isLoad.value = true;
  }
};

const mulaiLayarLoading = () => {
  clearTimeout(penghitungMinimum);
  clearTimeout(penghitungMaksimum);

  clearTimeout(penghitungGerbang);

  isLoad.value = false;
  waktuMinimumLewat.value = false;
  gerbangTampil.value = true; // gerbang dipasang lagi, dalam keadaan tertutup
  gerbangMembuka.value = false;
  pageLoading.reset(); // pengambilan data halaman sebelumnya tidak relevan lagi

  // Dipanggil di sini karena pada titik ini gerbangnya SUDAH tertutup — baik
  // saat refresh (terpasang langsung tertutup) maupun saat pindah halaman
  // (fungsi ini berjalan setelah animasi menutup selesai).
  mulaiCahaya();

  const waktuMinimum = pilihWaktuMinimum();
  baruDitutupUntukPindah = false;

  penghitungMinimum = setTimeout(() => {
    waktuMinimumLewat.value = true;
    cobaTutupLayarLoading();
  }, waktuMinimum);

  // Kalau ada pengambilan data yang menggantung (server tidak menjawab),
  // layar loading tetap menutup daripada pengunjung terjebak selamanya.
  penghitungMaksimum = setTimeout(() => {
    isLoad.value = true;
  }, MAX_LOADING_MS);
};

const tutupGerbang = () =>
  new Promise((selesai) => {
    clearTimeout(penghitungGerbang);

    // Sudah terpasang dan tertutup: tidak ada yang perlu dianimasikan.
    if (gerbangTampil.value && !gerbangMembuka.value) {
      selesai();
      return;
    }

    // Kunci gulir selama peralihan, supaya halaman lama tidak ikut tergeser.
    document.body.style.overflow = "hidden";
    hentikanSmoothScroll();

    cahayaJalan.value = false; // cahaya diam selama gerbang menutup

    gerbangGelap.value = document.documentElement.classList.contains("dark");
    gerbangTampil.value = true;
    gerbangMembuka.value = true; // posisi awal: terbuka (di luar layar)

    nextTick(() => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          gerbangMembuka.value = false; // -> menutup
          setTimeout(selesai, DURASI_TUTUP_MS);
        });
      });
    });
  });

const sebarPutih = () =>
  new Promise((selesai) => {
    gerbangMemutih.value = true;
    setTimeout(() => {
      gerbangGelap.value = false;
      setTimeout(() => {
        gerbangMemutih.value = false;
      }, DURASI_TUTUP_MS + 100);
      selesai();
    }, DURASI_PUTIH_MS);
  });

const batalkanSebarWarna = () => {
  clearTimeout(penghitungWarna);
  clearTimeout(penghitungPiringan);
  gerbangMenggelap.value = false;
  gerbangMemutih.value = false;
  piringanTertunda.value = false;
};

const sebarPutihSaatLoading = () => {
  batalkanSebarWarna();
  if (
    !gerbangGelap.value ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    gerbangGelap.value = false;
    return;
  }

  gerbangMemutih.value = true;
  penghitungWarna = setTimeout(() => {
    gerbangGelap.value = false;
    penghitungWarna = setTimeout(() => {
      gerbangMemutih.value = false;
    }, DURASI_TUTUP_MS + 100);
  }, DURASI_PUTIH_MS);
};

const sebarGelap = () => {
  batalkanSebarWarna();
  gerbangGelap.value = true;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  gerbangMenggelap.value = true;
  piringanTertunda.value = true;
  penghitungPiringan = setTimeout(() => {
    piringanTertunda.value = false;
  }, PIRINGAN_GELAP_MS);
  penghitungWarna = setTimeout(() => {
    gerbangMenggelap.value = false;
  }, DURASI_GELAP_MS);
};

const bukaGerbangKembali = () => {
  gerbangMembuka.value = true;
  penghitungGerbang = setTimeout(() => {
    gerbangTampil.value = false;
    gerbangGelap.value = document.documentElement.classList.contains("dark");
  }, DURASI_BUKA_MS);
  document.body.style.overflow = "";
  perbaruiSmoothScroll();
};

let sedangBukaProduk = false;

const bukaProdukTabBaru = async (url) => {
  const gelap = document.documentElement.classList.contains("dark");
  const gerakDikurangi = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (!isLightProductUrl(url) || gerakDikurangi || !isLoad.value) {
    window.open(url, "_blank", "noopener");
    return;
  }
  if (sedangBukaProduk) return;
  sedangBukaProduk = true;

  await tutupGerbang();
  if (gelap) await sebarPutih();

  const tab = window.open(url, "_blank");
  if (tab) {
    tab.opener = null;
    bukaGerbangKembali();
  } else if (url.startsWith("/")) {
    await router.push(url);
  } else {
    window.location.assign(url);
  }
  sedangBukaProduk = false;
};

provide("bukaProdukTabBaru", bukaProdukTabBaru);

const lepasPenjagaRute = router.beforeEach(async (to, from) => {
  if (!from.name) return true;
  if (to.path === from.path) return true;
  if (
    standaloneRoutes.includes(to.path) ||
    standaloneRoutes.includes(from.path)
  ) {
    return true;
  }

  await tutupGerbang();
  baruDitutupUntukPindah = true;
  return true;
});

let sedangMuatUlang = false;

const tanganiTombolRefresh = (e) => {
  if (sedangMuatUlang) return; // sudah berjalan, jangan dipicu dua kali
  if (isStandaloneRoute.value) return; // halaman standalone tanpa gerbang

  const F5 =
    e.key === "F5" && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey;
  const ctrlR =
    (e.ctrlKey || e.metaKey) &&
    !e.shiftKey &&
    !e.altKey &&
    (e.key === "r" || e.key === "R");

  // Ctrl+Shift+R / Ctrl+F5 = muat ulang paksa (abaikan cache). Sengaja
  // dibiarkan apa adanya, karena itu dipakai justru saat menelusuri masalah —
  // menggantinya dengan muat ulang biasa malah menghalangi.
  if (!F5 && !ctrlR) return;

  e.preventDefault();
  sedangMuatUlang = true;

  tutupGerbang().then(() => {
    window.location.reload();
  });
};

const tutupGerbangSebelumDisimpan = (event) => {
  if (!event.persisted || isStandaloneRoute.value) return;
  if (gerbangTampil.value && !gerbangMembuka.value) return;
  clearTimeout(penghitungGerbang);
  cahayaJalan.value = false;
  gerbangGelap.value = document.documentElement.classList.contains("dark");
  gerbangMembuka.value = false;
  gerbangTampil.value = true;
};

const lanjutkanSetelahDipulihkan = (event) => {
  if (!event.persisted || isStandaloneRoute.value) return;
  baruDitutupUntukPindah = true;
  mulaiLayarLoading();
};

const lanjutkanGerbangSitusLain = () => {
  mulaiLayarLoading();
  if (datangDariGerbangTerang && temaGelapTersimpan) sebarGelap();
  setTimeout(() => {
    document.documentElement.classList.remove(
      "gerbang-dari-terang",
      "gerbang-dari-gelap",
    );
  }, DURASI_GELAP_MS);
};

router.isReady().finally(() =>
  nextTick(() => {
    ruteAwalTergambar.value = true;
    cobaTutupLayarLoading();
  }),
);

// Dijalankan langsung saat komponen disiapkan — sebelum halaman di dalamnya
// sempat mengambil data — supaya hitungannya tidak saling menimpa.
if (isStandaloneRoute.value) {
  isLoad.value = true;
} else if (datangDariGerbangTerang || datangDariGerbangGelap) {
  lanjutkanGerbangSitusLain();
} else {
  mulaiLayarLoading();
}

const perbaruiSmoothScroll = () => {
  // Halaman standalone: Lenis DILEPAS, bukan sekadar dihentikan.
  //
  // `lenis.stop()` memasang kelas `lenis-stopped` pada <html>, dan CSS bawaan
  // Lenis memberi kelas itu `overflow: clip`. Itu memang yang diinginkan saat
  // mengunci latar di balik modal — tapi di sini akibatnya gulir NATIVE ikut
  // mati, sehingga halaman panjang seperti /face-tracking tidak bisa digulir
  // sama sekali di layar sempit. Melepasnya membersihkan kelas itu dan
  // mengembalikan window.scrollTo yang sempat ditambal.
  if (isStandaloneRoute.value) {
    copotSmoothScroll();
    return;
  }

  if (!isLoad.value) {
    hentikanSmoothScroll();
    return;
  }

  // Idempoten, dan memasang ulang kalau sebelumnya dilepas oleh halaman
  // standalone yang baru saja ditinggalkan.
  pasangSmoothScroll();
  jalankanSmoothScroll();
};

// Kunci scroll selama layar loading tampil, supaya konten di baliknya tidak
// ikut tergeser oleh pengunjung.
watch(
  isLoad,
  (siap) => {
    document.body.style.overflow = siap ? "" : "hidden";
    perbaruiSmoothScroll();
    if (!siap) return;

    // Layar loading baru saja menutup, konten kini benar-benar terlihat.
    // Di sinilah animasi scroll (AOS) diberi aba-aba untuk mulai, supaya
    // isinya masuk dengan animasi, bukan muncul mendadak.
    // nextTick menunggu Vue selesai menggambar dulu.
    // Aba-aba gerbang bergeser ke tepi. Daunnya baru dilepas dari halaman
    // setelah geserannya selesai — kalau dilepas sekarang, animasinya
    // terpotong dan konten muncul mendadak seperti sebelumnya.
    cahayaJalan.value = false; // cahaya berhenti saat gerbang membuka
    gerbangMembuka.value = true;
    penghitungGerbang = setTimeout(() => {
      gerbangTampil.value = false;
    }, DURASI_BUKA_MS);

    nextTick(() => {
      document.dispatchEvent(new Event("seleris:content-ready"));
      AOS.refreshHard(); // pindah halaman berarti elemen baru, perlu dipindai ulang
    });
  },
  { immediate: true },
);

// Setiap kali pengambilan data selesai, cek apakah layar sudah boleh ditutup
watch(() => pageLoading.pending, cobaTutupLayarLoading);

onMounted(() => {
  themeStore.loadTheme();
  updateDarkMode();
  languageStore.loadLanguage();
  window.addEventListener("scroll", handleScroll, { passive: true });

  // Smooth scroll dipasang sekali untuk seluruh situs. Semua kodenya ada di
  // src/utils/smoothScroll.js — komponen lain tidak perlu tahu apa-apa.
  pasangSmoothScroll();
  perbaruiSmoothScroll();

  window.addEventListener("keydown", tanganiTombolRefresh);
  window.addEventListener("pagehide", tutupGerbangSebelumDisimpan);
  window.addEventListener("pageshow", lanjutkanSetelahDipulihkan);

  hitungSirkuit();
  window.addEventListener("resize", hitungSirkuit, { passive: true });

  // Satu gambar layar setelah terpasang, supaya tinggi nol-nya sempat
  // tergambar dulu dan pertumbuhannya benar-benar terlihat.
  requestAnimationFrame(() => {
    garisTumbuh.value = true;
  });

  if (datangDariGerbangGelap && !temaGelapTersimpan) {
    requestAnimationFrame(() => requestAnimationFrame(sebarPutihSaatLoading));
  }
});

onUnmounted(() => {
  lepasPenjagaRute();
  window.removeEventListener("keydown", tanganiTombolRefresh);
  window.removeEventListener("pagehide", tutupGerbangSebelumDisimpan);
  window.removeEventListener("pageshow", lanjutkanSetelahDipulihkan);
  window.removeEventListener("resize", hitungSirkuit);
  window.removeEventListener("scroll", handleScroll);
  if (scrollRafId) cancelAnimationFrame(scrollRafId);
});

watch(
  () => route.fullPath,
  (newPath, oldPath) => {
    updateDarkMode();
    if (newPath.split("#")[0] !== oldPath.split("#")[0]) {
      // Standalone routes tidak perlu loading screen
      if (standaloneRoutes.includes(newPath)) {
        isLoad.value = true;
        perbaruiSmoothScroll(); // halaman standalone: smooth scroll ditahan
        return;
      }
      mulaiLayarLoading();
      if (halamanTerangSaja(newPath)) {
        sebarPutihSaatLoading();
      } else if (halamanTerangSaja(oldPath) && themeStore.isDark) {
        sebarGelap();
      }
    }
  },
);

// Conditional route
const isProductRoute = computed(() => route.path.startsWith("/product"));
const isTermsRoute = computed(() => route.path === "/terms");
const isSecurityRoute = computed(() => route.path === "/security");
const isPrivacyRoute = computed(() => route.path === "/privacy");
const isBookDemoRoute = computed(() => route.path === "/book-a-demo");
const isCompanyRoute = computed(() => route.path === "/about/company");
const isBlogDetail = computed(() => route.path.startsWith("/blog/"));

const BASE_URL = import.meta.env.VITE_API_URL;
const headerApi = {
  headers: {
    Accept: "application/json",
  },
};

const getTracking = async () => {
  try {
    const getGuestData = await axios.get(
      `${BASE_URL}/api/v1/app/visitors/track`,
      headerApi,
    );
  } catch (error) {
    console.error("Error:", error);
  }
};

watch(
  () => scrollStore.isScrolled,
  (isScrolled) => {
    if (!isScrolled) {
      isTooltipOpen.value = false;
    }
  },
);

onMounted(() => {
  getTracking();
});
</script>

<template>
  <template v-if="isStandaloneRoute">
    <div class="w-full h-auto !bg-[#F4F4F4]">
      <router-view />
    </div>
  </template>

  <template v-else>
    <div
      v-if="gerbangTampil"
      :class="[
        'fixed inset-0 z-[9999] overflow-hidden',
        gerbangMembuka ? 'pointer-events-none' : '',
      ]"
    >
      <div
        :class="[
          'absolute bottom-0 left-0 w-full h-1/2 lg:bottom-auto lg:left-auto lg:top-0 lg:right-0 lg:w-1/2 lg:h-full',
          gerbangMenggelap || gerbangMemutih
            ? 'transition-transform'
            : 'transition-[transform,background-color]',
          gerbangGelap ? 'bg-[#17181A]' : 'bg-[#F9F9F9]',
          gerbangMembuka ? 'duration-[1100ms]' : 'duration-[700ms]',
          gerbangMembuka
            ? 'ease-[cubic-bezier(.16,1,.3,1)]'
            : 'ease-[cubic-bezier(.6,0,.15,1)]',
          'delay-[70ms]',
          gerbangMembuka
            ? 'translate-y-full lg:translate-y-0 lg:translate-x-full'
            : 'translate-x-0 translate-y-0',
        ]"
      >
        <div
          aria-hidden="true"
          :class="[
            'gerbang-putih gerbang-putih-a',
            gerbangMemutih ? 'is-menyebar' : '',
            gerbangMenggelap ? 'is-menyusut' : '',
          ]"
        ></div>
      </div>

      <div
        :class="[
          'absolute top-0 left-0 w-full h-1/2 lg:w-1/2 lg:h-full z-20',
          gerbangMenggelap || gerbangMemutih
            ? 'transition-transform'
            : 'transition-[transform,background-color]',
          gerbangGelap ? 'bg-[#17181A]' : 'bg-[#F9F9F9]',
          gerbangMembuka ? 'duration-[1100ms]' : 'duration-[700ms]',
          gerbangMembuka
            ? 'ease-[cubic-bezier(.16,1,.3,1)]'
            : 'ease-[cubic-bezier(.6,0,.15,1)]',
          gerbangMembuka
            ? 'translate-y-[calc(-100%_-_11rem)] lg:translate-y-0 lg:translate-x-[calc(-100%_-_11rem)]'
            : 'translate-x-0 translate-y-0',
        ]"
      >
        <div
          aria-hidden="true"
          :class="[
            'gerbang-putih gerbang-putih-b',
            gerbangMemutih ? 'is-menyebar' : '',
            gerbangMenggelap ? 'is-menyusut' : '',
          ]"
        ></div>

        <div
          :class="[
            'absolute left-1/2 bottom-0 lg:left-auto lg:bottom-auto lg:top-1/2 lg:right-0 flex items-center justify-center w-[170px] h-[170px] md:w-[240px] md:h-[240px] lg:w-[280px] lg:h-[280px] rounded-full shadow-2xl -translate-x-1/2 translate-y-1/2 lg:translate-x-1/2 lg:-translate-y-1/2 transition-[transform,background-color] duration-700 ease-[cubic-bezier(.16,1,.3,1)]',
            garisTumbuh && !gerbangMembuka ? 'scale-100' : 'scale-95',
            gerbangTampakGelap ? 'bg-[#17181A]' : 'bg-[#F9F9F9]',
          ]"
        >
          <video
            autoplay
            loop
            muted
            playsinline
            preload="auto"
            aria-hidden="true"
            @contextmenu.prevent
            @loadeddata="tandaiAnimasiSiap"
            @canplay="tandaiAnimasiSiap"
            :class="[
              'w-[132px] md:w-[186px] lg:w-[218px] h-auto object-contain transition-opacity duration-200 ease-out',
              animasiLoadingSiap ? 'opacity-100' : 'opacity-0',
            ]"
          >
            <source :src="loadingAnimationSafari" type="video/quicktime" />
            <source :src="loadingAnimation" type="video/webm" />
          </video>
        </div>

        <svg
          aria-hidden="true"
          :width="sisiSirkuit"
          :height="sisiSirkuit"
          :class="[
            'absolute left-1/2 bottom-0 lg:left-auto lg:bottom-auto lg:top-1/2 lg:right-0 pointer-events-none -translate-x-1/2 translate-y-1/2 lg:translate-x-1/2 lg:-translate-y-1/2 origin-center',
            '-rotate-90 lg:rotate-0',
          ]"
        >
          <path
            :d="lintasanSirkuit"
            fill="none"
            stroke="currentColor"
            stroke-width="1"
            :class="[
              'transition-colors duration-700',
              gerbangTampakGelap ? 'text-white/15' : 'text-black/10',
            ]"
          />

          <g opacity="0.85">
            <path
              v-for="(jalur, i) in jalurCahaya"
              :key="i"
              :d="jalur"
              pathLength="100"
              fill="none"
              stroke="#1AB24F"
              stroke-width="2"
              stroke-linecap="round"
              :class="[
                'sirkuit-cahaya',
                cahayaJalan ? 'sirkuit-cahaya-jalan' : '',
              ]"
            />
          </g>
        </svg>
      </div>
    </div>

    <template v-if="!isProductRoute">
      <div
        :class="[
          'relative w-full h-auto font-poppins dark:bg-[#17181A] dark:text-white',
          isTermsRoute || isSecurityRoute || isPrivacyRoute
            ? 'bg-[#FFFFFF]'
            : 'bg-[#f9fafb]',
          isBookDemoRoute
            ? 'min-h-[100dvh] w-full dark:lg:bg-[radial-gradient(circle_at_0%_30%,_#3CFF7A_-70%,_#17181A_30%)]'
            : '',
          isCompanyRoute ? 'min-h-[100dvh] w-full' : '',
          !isBlogDetail ? 'overflow-x-clip' : '',
        ]"
      >
        <main
          :class="[
            'relative w-full max-w-[1440px] mx-auto z-10',
            isLoad ? 'animate__animated animate__fadeIn animate__faster' : '',
          ]"
        >
          <div
            class="flex fixed top-0 w-full h-auto z-50 transition-all duration-300 ease-in-out"
          >
            <Navbar />
          </div>

          <ScrollTopButton />

          <Sidebar />

          <router-view />

          <section
            class="flex flex-col relative w-full mx-auto h-auto mt-32 px-8 xls:px-8 2xls:px-0"
            v-if="
              route.path !== '/blogs' &&
              !route.path.startsWith('/blog/') &&
              !route.path.startsWith('/workshop')
            "
          >
            <Touch />
          </section>
        </main>

        <footer
          :class="[
            'w-full max-w-[1440px] h-auto px-8 mt-20 mx-auto z-10 dark:bg-[#17181A]/70',
            isLoad ? 'animate__animated animate__fadeIn animate__faster' : '',
          ]"
        >
          <Footer />
        </footer>
      </div>
    </template>

    <template v-else>
      <router-view
        :class="[
          'bg-[#FAFAFA]',
          isLoad ? 'animate__animated animate__fadeIn animate__faster' : '',
        ]"
      />
    </template>
  </template>
</template>

<style scoped>
.gerbang-putih {
  --pusat-putih: 50% 0%;
  position: absolute;
  inset: 0;
  background: #f9f9f9;
  clip-path: circle(0 at var(--pusat-putih));
  pointer-events: none;
}

.gerbang-putih-b {
  --pusat-putih: 50% 100%;
}

@media (min-width: 1024px) {
  .gerbang-putih-a {
    --pusat-putih: 0% 50%;
  }

  .gerbang-putih-b {
    --pusat-putih: 100% 50%;
  }
}

.gerbang-putih.is-menyebar {
  clip-path: circle(150vmax at var(--pusat-putih));
  transition: clip-path 1100ms cubic-bezier(0.65, 0, 0.35, 1);
}

.gerbang-putih.is-menyusut {
  animation: gerbang-menyusut 1100ms cubic-bezier(0.65, 0, 0.35, 1) both;
}

@keyframes gerbang-menyusut {
  from {
    clip-path: circle(72vmax at var(--pusat-putih));
  }
  to {
    clip-path: circle(0 at var(--pusat-putih));
  }
}

.fade-slide-enter-active,
.fade-slide-leave-active {
  transition:
    opacity 0.4s ease,
    transform 0.4s ease;
}
.fade-slide-enter-from,
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
.fade-slide-enter-to,
.fade-slide-leave-from {
  opacity: 1;
  transform: translateY(0);
}

.bouncing-loader {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
}
.bouncing-loader > div {
  animation: bounce 0.6s infinite alternate;
}
@keyframes bounce {
  to {
    transform: translateY(-16px);
    opacity: 0.5;
  }
}
</style>

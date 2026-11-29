import React, { useState } from 'react';
import { HOME_VERIFICATION_QUIZ } from '../data/ocopData';
import { StationTab } from './TopNav';
import { logEvent, updateLearningProgress, LearningProgress } from '../utils/tracker';
import { playSfxCorrect, playSfxWrong, playSfxVictory } from '../utils/sound';
import { fireConfetti, fireBigCelebration } from '../utils/confetti';

interface HomeViewProps {
  onNavigateStation: (tab: StationTab, stationLogName: string) => void;
  onOpenStemGame: () => void;
  progress: LearningProgress;
}

const FANNED_LEFT_IMAGES = [
  {
    src: '/image/branch1.jpg',
    alt: 'Đặc sản Mật ong Bảo An Tây Ninh',
    sizeClass: 'w-28 h-36 sm:w-36 sm:h-44 md:w-44 md:h-52',
    className:
      '-rotate-12 -translate-x-2 sm:-translate-x-4 translate-y-2 hover:rotate-0 hover:scale-110 hover:z-20'
  },
  {
    src: '/image/hero-muoi-thang-loi.jpg',
    alt: 'Đặc sản Muối ớt & Muối sấy Thắng Lợi Tây Ninh',
    sizeClass: 'w-36 h-28 sm:w-44 sm:h-32 md:w-52 md:h-40',
    className:
      'rotate-8 translate-x-2 sm:translate-x-5 -translate-y-2 hover:rotate-0 hover:scale-110 hover:z-20'
  }
];

const FANNED_RIGHT_IMAGES = [
  {
    src: '/image/hero-dau-tram.jpg',
    alt: 'Dầu tràm gió OCOP 4 sao – Giải Nhì Hội thi OCOP Tây Ninh',
    sizeClass: 'w-36 h-28 sm:w-44 sm:h-32 md:w-52 md:h-40',
    className:
      'rotate-12 translate-x-2 sm:translate-x-4 translate-y-2 hover:rotate-0 hover:scale-110 hover:z-20'
  },
  {
    src: '/image/hero-hat-dieu.jpg',
    alt: 'Đặc sản Hạt điều rang muối Như Anh OCOP Tây Ninh',
    sizeClass: 'w-36 h-28 sm:w-44 sm:h-32 md:w-52 md:h-40',
    className:
      '-rotate-9 -translate-x-2 sm:-translate-x-5 -translate-y-2 hover:rotate-0 hover:scale-110 hover:z-20'
  }
];

interface CarouselMediaItem {
  type: 'image' | 'video';
  src: string;
  alt: string;
  poster?: string;
}

const CAROUSEL_SLIDES: CarouselMediaItem[] = [
  {
    type: 'image',
    src: '/image/slide1.jpg',
    alt: 'Sản phẩm 1 - Mật ong Bảo An (Phường Tân Ninh)'
  },
  {
    type: 'image',
    src: '/image/slide2.jpg',
    alt: 'Sản phẩm 2 - Bánh tráng Tân Nhiên (Phường Long Hoa)'
  },
  {
    type: 'image',
    src: '/image/slide3.jpg',
    alt: 'Sản phẩm 3 - Mãng cầu Bà Đen (Xã Tân Phú)'
  },
  {
    type: 'video',
    src: '/image/mang-cau.mov',
    poster: '/image/slide3.jpg',
    alt: 'Video giới thiệu Mãng cầu Bà Đen Tây Ninh'
  },
  {
    type: 'image',
    src: '/image/slide4.jpg',
    alt: 'Sản phẩm 4 - Nhang Vạn Linh Hương (Phường Long Hoa)'
  },
  {
    type: 'video',
    src: '/image/nhang.mov',
    poster: '/image/slide4.jpg',
    alt: 'Video giới thiệu Nhang Vạn Linh Hương Tây Ninh'
  },
  {
    type: 'image',
    src: '/image/slide5.jpg',
    alt: 'Sản phẩm 5 - Muối ớt Thắng Lợi (Phường Tân Ninh)'
  },
  {
    type: 'image',
    src: '/image/slide6.jpg',
    alt: 'Sản phẩm 6 - Yến sào Yến Loan (Phường Tân Ninh)'
  },
  {
    type: 'video',
    src: '/image/yen.mov',
    poster: '/image/slide6.jpg',
    alt: 'Video giới thiệu Yến sào Yến Loan Tây Ninh'
  }
];

const CAROUSEL_ACTIVITY_SLIDES = [
  {
    src: '/image/activity1.jpg',
    alt: 'Học sinh trải nghiệm thực tế tại cơ sở Nhang Vạn Linh Hương',
    width: 1024,
    height: 573
  },
  {
    src: '/image/activity2.jpg',
    alt: 'Ghi hình tư liệu thực tế tại làng nghề Nhang Vạn Linh Hương',
    width: 1024,
    height: 768
  },
  {
    src: '/image/activity3.jpg',
    alt: 'Đoàn dự án OCOP Tây Ninh thực tế tại HTX Dịch vụ nông nghiệp Minh Trung',
    width: 1024,
    height: 682
  },
  {
    src: '/image/activity4.jpg',
    alt: 'Tham quan Vựa trái cây Minh Trung – Nông sản sạch đạt chuẩn OCOP',
    width: 1024,
    height: 682
  },
  {
    src: '/image/activity5.jpg',
    alt: 'Vinh danh các học sinh đạt giải hoạt động trải nghiệm OCOP',
    width: 822,
    height: 540
  },
  {
    src: '/image/activity6.jpg',
    alt: 'Trao phần thưởng cho thí sinh đạt giải tìm hiểu sản phẩm OCOP',
    width: 822,
    height: 540
  },
  {
    src: '/image/activity7.jpg',
    alt: 'Cơ cấu giải thưởng Minigame khám phá OCOP Tây Ninh',
    width: 1024,
    height: 682
  },
  {
    src: '/image/activity8.jpg',
    alt: 'Bảng vàng vinh danh thí sinh và tập thể đạt giải OCOP – Nâng tầm giá trị Việt',
    width: 1024,
    height: 576
  },
  {
    src: '/image/activity9.jpg',
    alt: 'Đoàn giáo viên và học sinh tham quan thực tế tại Công ty TNHH Tân Nhiên',
    width: 1024,
    height: 682
  }
];

export function HomeView({
  onNavigateStation,
  onOpenStemGame,
  progress
}: HomeViewProps) {
  const [quizState, setQuizState] = useState<'idle' | 'playing' | 'finished'>('idle');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [cardAnim, setCardAnim] = useState<'none' | 'shake' | 'glow'>('none');

  const currentQ = HOME_VERIFICATION_QUIZ[currentIdx];
  const prefix = ['A', 'B', 'C', 'D'];

  function handleStartQuiz() {
    setCurrentIdx(0);
    setScore(0);
    setSelectedOpt(null);
    setCardAnim('none');
    setQuizState('playing');
    logEvent('BAT_DAU_QUIZ_TRANG_CHU', 'Bắt đầu làm 4 câu kiểm chứng');
  }

  function handleSelectOption(optIndex: number) {
    if (selectedOpt !== null) return;
    setSelectedOpt(optIndex);

    const isCorrect = optIndex === currentQ.correctIndex;
    if (isCorrect) {
      setScore((prev) => prev + 1);
      setCardAnim('glow');
      playSfxCorrect();
      fireConfetti(40);
    } else {
      setCardAnim('shake');
      playSfxWrong();
    }
  }

  function handleNextQuestion() {
    if (currentIdx < HOME_VERIFICATION_QUIZ.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOpt(null);
      setCardAnim('none');
    } else {
      setQuizState('finished');
      if (score >= 3) {
        playSfxVictory();
        fireBigCelebration();
      }
      logEvent('HOAN_THANH_QUIZ_TRANG_CHU', `Điểm: ${score}/4`);
      updateLearningProgress((prev) => ({
        ...prev,
        homeQuizBestScore:
          prev.homeQuizBestScore === null ? score : Math.max(prev.homeQuizBestScore, score)
      }));
    }
  }

  return (
    <div className="w-full space-y-8 sm:space-y-14 pb-6 sm:pb-10">
      {/* HERO SECTION TRẢI RỘNG TOÀN MÀN HÌNH TỪ TRÁI SANG PHẢI VỚI NỀN NÚI BÀ ĐEN (/image/hero-banner-bg.jpg) */}
      <section
        className="relative w-full bg-cover bg-center bg-no-repeat border-b border-amber-300/80 px-4 py-10 sm:px-10 sm:py-16 lg:py-20 overflow-hidden shadow-md"
        style={{ backgroundImage: "url('/image/hero-banner-bg.jpg')" }}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center relative z-10">
          {/* Cột trái: 2 ảnh xòe bên trái */}
          <div className="lg:col-span-3 flex flex-row lg:flex-col items-center justify-center gap-3 sm:gap-6 order-2 lg:order-1">
            {FANNED_LEFT_IMAGES.map((img) => (
              <div
                key={img.src}
                className={`${img.sizeClass} bg-white p-1.5 sm:p-2 rounded-2xl shadow-lg border-2 border-white/95 transition-all duration-300 select-none ${img.className}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-xl block pointer-events-none"
                />
              </div>
            ))}
          </div>

          {/* Cột giữa: Tiêu đề trung tâm phông chữ hiện đại, rõ nét, dễ nhận diện */}
          <div className="lg:col-span-6 text-center space-y-3.5 sm:space-y-5 order-1 lg:order-2 z-10">
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/85 backdrop-blur-sm border border-emerald-700/25 text-xs sm:text-sm font-bold text-emerald-900 tracking-wide shadow-sm">
              <span>Cẩm nang số tương tác · Phường Tân Ninh, Tỉnh Tây Ninh</span>
            </div>

            <h1 className="font-hero-title not-italic uppercase tracking-tight leading-tight select-none space-y-1.5">
              <span className="block text-2xl sm:text-3xl md:text-4xl font-extrabold text-emerald-900 [text-shadow:_0_2px_10px_rgba(255,255,255,0.95),_0_0_3px_rgba(255,255,255,1)]">
                Khám Phá
              </span>
              <span className="block text-3xl sm:text-5xl md:text-[52px] font-black text-amber-700 [text-shadow:_0_2px_12px_rgba(255,255,255,1),_0_1px_3px_rgba(255,255,255,1)]">
                OCOP Tây Ninh
              </span>
              <span className="block whitespace-nowrap text-[17px] sm:text-3xl lg:text-[28px] xl:text-[34px] font-extrabold text-slate-900 [text-shadow:_0_2px_10px_rgba(255,255,255,0.95),_0_0_3px_rgba(255,255,255,1)]">
                Cẩm Nang Số Tương Tác
              </span>
              <span className="block text-xl sm:text-3xl md:text-4xl font-extrabold text-emerald-800 [text-shadow:_0_2px_10px_rgba(255,255,255,0.95),_0_0_3px_rgba(255,255,255,1)]">
                Dành Cho Học Sinh
              </span>
            </h1>

            <p className="text-base sm:text-xl font-bold text-slate-800 leading-relaxed max-w-xl mx-auto [text-shadow:_0_1px_8px_rgba(255,255,255,0.95)]">
              Bạn có thực sự hiểu sản phẩm mình lựa chọn?
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => onNavigateStation('nhan-dien', 'NHAN_DIEN')}
                className="px-6 py-3.5 bg-emerald-800 hover:bg-emerald-900 text-white text-xs sm:text-sm font-bold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-md text-center"
              >
                🐝 Bắt đầu Trạm 1: Nhận diện OCOP &rarr;
              </button>
              <button
                type="button"
                onClick={onOpenStemGame}
                className="px-6 py-3.5 bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-bold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-md hover:shadow-lg text-center"
              >
                🏛️ Chơi Game: Xây Tháp Tri Thức OCOP
              </button>
            </div>
          </div>

          {/* Cột phải: 2 ảnh xòe bên phải */}
          <div className="lg:col-span-3 flex flex-row lg:flex-col items-center justify-center gap-3 sm:gap-6 order-3">
            {FANNED_RIGHT_IMAGES.map((img) => (
              <div
                key={img.src}
                className={`${img.sizeClass} bg-white p-1.5 sm:p-2 rounded-2xl shadow-lg border-2 border-white/95 transition-all duration-300 select-none ${img.className}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-xl block pointer-events-none"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2 DÃY ẢNH & VIDEO TRƯỢT NGANG NGƯỢC CHIỀU NHAU TRẢI DÀI TOÀN MÀN HÌNH */}
      <section
        aria-label="Dãy ảnh sản phẩm và hoạt động trải nghiệm OCOP Tây Ninh"
        className="w-full overflow-hidden py-2 space-y-4"
      >
        {/* Hàng 1: Ảnh sản phẩm OCOP & 3 Video tự động phát ngay sau sản phẩm tương ứng (chạy từ phải sang trái) */}
        <div className="carousel-track">
          {[...CAROUSEL_SLIDES, ...CAROUSEL_SLIDES].map((slide, idx) =>
            slide.type === 'video' ? (
              <div
                key={`${slide.src}-${idx}`}
                className="w-80 sm:w-[368px] h-52 rounded-2xl overflow-hidden shrink-0 bg-slate-900 shadow-sm border border-amber-300/90 relative"
              >
                <video
                  ref={(el) => {
                    if (el && !el.muted) {
                      el.muted = true;
                    }
                  }}
                  onCanPlay={(e) => {
                    const vid = e.currentTarget;
                    vid.muted = true;
                    if (vid.paused) {
                      vid.play().catch(() => {});
                    }
                  }}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  poster={slide.poster}
                  aria-label={slide.alt}
                  className="w-full h-full object-cover block pointer-events-none"
                >
                  <source src={slide.src} type="video/mp4" />
                  <source src={slide.src} type="video/quicktime" />
                </video>
              </div>
            ) : (
              <div
                key={`${slide.src}-${idx}`}
                className="w-44 h-52 rounded-2xl overflow-hidden shrink-0 bg-white shadow-sm border border-slate-200/80"
              >
                <img
                  src={slide.src}
                  alt={slide.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover block hover:scale-105 transition-transform duration-300"
                />
              </div>
            )
          )}
        </div>

        {/* Hàng 2: Ảnh hoạt động thực tế & vinh danh giải thưởng (chạy ngược lại từ trái sang phải) */}
        <div className="carousel-track-reverse">
          {[...CAROUSEL_ACTIVITY_SLIDES, ...CAROUSEL_ACTIVITY_SLIDES].map((slide, idx) => (
            <div
              key={`${slide.src}-${idx}`}
              className="h-44 sm:h-52 rounded-2xl overflow-hidden shrink-0 bg-white shadow-sm border border-slate-200/80"
            >
              <img
                src={slide.src}
                alt={slide.alt}
                width={slide.width}
                height={slide.height}
                referrerPolicy="no-referrer"
                className="h-full w-auto object-cover block hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-3 sm:px-6 space-y-8 sm:space-y-14">
      {/* BỐ CỤC LƯỚI 2 CỘT CHO 4 TRẠM HỌC TẬP CHÍNH (DÙNG ĐÚNG ẢNH TRONG /image/) */}
      <section aria-labelledby="stations-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200 pb-4">
          <div>
            <h2 id="stations-heading" className="text-2xl font-bold text-slate-900">
              01. Bốn Trạm Trải Nghiệm & Khám Phá OCOP
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Lựa chọn từng trạm theo thứ tự hoặc bấm trực tiếp vào học phần bạn muốn thực hành.
            </p>
          </div>
          <div className="text-xs text-slate-500 font-mono-code">
            Đã hoàn thành Trạm 1: {progress.investigationCompleted ? '1/1' : '0/1'} · Đã mở bản đồ: {progress.mapPinsVisited.length}/8
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* Mục 1: Nhận diện (/image/nhan-dien-banner.jpg) */}
          <article className="bg-white/95 border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 shadow-sm">
            <div>
              <div className="rounded-2xl overflow-hidden mb-4 border border-slate-200/80 aspect-[16/10] bg-slate-50 flex items-center justify-center p-1 shadow-xs">
                <img
                  src="/image/nhan-dien-banner.jpg"
                  alt="Nhận diện OCOP"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain block hover:scale-102 transition-transform duration-300"
                />
              </div>
              <div className="text-xs text-emerald-800 font-semibold mb-1">
                Trạm 1 · Gặp gỡ Ong Vàng & Giải mã OCOP
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">Nhận diện</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                Hiệu ứng bong bóng chào mừng và đồng hành cùng Ong Vàng Tây Ninh tìm hiểu khái niệm OCOP là gì, 6 nhóm ngành hàng và cách chấm điểm cấp sao (1 đến 5 sao) cho sản phẩm OCOP.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pt-3 border-t border-slate-100">
              <span className="text-xs text-slate-500">
                {progress.investigationCompleted ? '✓ Đã hoàn thành cùng Ong Vàng' : 'Khái niệm & Cấp sao OCOP'}
              </span>
              <button
                type="button"
                onClick={() => onNavigateStation('nhan-dien', 'NHAN_DIEN')}
                className="w-full sm:w-auto text-center px-4 py-2 bg-slate-900 hover:bg-emerald-800 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Mở Trạm 1 &rarr;
              </button>
            </div>
          </article>

          {/* Mục 2: Bản đồ OCOP (/image/ban-do-ocop-banner.jpg) */}
          <article className="bg-white/95 border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 shadow-sm">
            <div>
              <div className="rounded-2xl overflow-hidden mb-4 border border-slate-200/80 aspect-[16/10] bg-[#eef8f5] flex items-center justify-center p-1 shadow-xs">
                <img
                  src="/image/ban-do-ocop-banner.jpg"
                  alt="Bản đồ sản phẩm OCOP tỉnh Tây Ninh – 8 trạm đặc sản"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain block hover:scale-102 transition-transform duration-300 rounded-xl"
                />
              </div>
              <div className="text-xs text-emerald-800 font-semibold mb-1">
                Trạm 2 · Bản đồ lớn 8 sản phẩm & định vị Google Maps
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">Bản đồ OCOP</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                Khám phá 8 linh vật & 8 đặc sản (Mật ong, Mãng cầu, Hạt điều, Bánh tráng, Muối ớt, Dầu tràm gió Mộc Hoá Việt Nam, Yến sào, Nhang) và bấm chuyển trang trực tiếp sang vị trí thực tế trên Google Maps.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pt-3 border-t border-slate-100">
              <span className="text-xs text-slate-500">
                Đã khám phá {progress.mapPinsVisited.length}/8 điểm ghim
              </span>
              <button
                type="button"
                onClick={() => onNavigateStation('ban-do', 'BAN_DO_OCOP')}
                className="w-full sm:w-auto text-center px-4 py-2 bg-slate-900 hover:bg-emerald-800 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Khám phá bản đồ &rarr;
              </button>
            </div>
          </article>

          {/* Mục 3: Kho sản phẩm (/image/card3.jpg) */}
          <article className="bg-white/95 border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 shadow-sm">
            <div>
              <div className="rounded-2xl overflow-hidden mb-4 border border-slate-200/80 aspect-[16/10] bg-slate-50 flex items-center justify-center p-1 shadow-xs">
                <img
                  src="/image/card3.jpg"
                  alt="Kho sản phẩm"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain block hover:scale-102 transition-transform duration-300"
                />
              </div>
              <div className="text-xs text-emerald-800 font-semibold mb-1">
                Trạm 3 · Thư viện số 8 sản phẩm & 8 linh vật OCOP
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">Kho sản phẩm</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                Tra cứu đầy đủ 8 hồ sơ chuẩn hóa: Mật ong, Mãng cầu, Hạt điều, Bánh tráng, Muối ớt, Dầu tràm gió Mộc Hoá Việt Nam, Yến sào và Nhang.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pt-3 border-t border-slate-100">
              <span className="text-xs text-slate-500">
                Đã xem {progress.repoProductsViewed.length}/8 hồ sơ sản phẩm
              </span>
              <button
                type="button"
                onClick={() => onNavigateStation('kho-san-pham', 'KHO_SAN_PHAM')}
                className="w-full sm:w-auto text-center px-4 py-2 bg-slate-900 hover:bg-emerald-800 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Mở Kho sản phẩm &rarr;
              </button>
            </div>
          </article>

          {/* Mục 4: Thử thách (/image/card4.jpg) */}
          <article className="bg-white/95 border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 shadow-sm">
            <div>
              <div className="rounded-2xl overflow-hidden mb-4 border border-slate-200/80 aspect-[16/10] bg-amber-50/30 flex items-center justify-center p-1 shadow-xs">
                <img
                  src="/image/card4.jpg"
                  alt="Thử thách"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain block hover:scale-102 transition-transform duration-300"
                />
              </div>
              <div className="text-xs text-emerald-800 font-semibold mb-1">
                Trạm 4 · Đánh giá năng lực 10 câu hỏi
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">Thử thách</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                Trò chơi đố vui và bài kiểm tra 10 câu hỏi tổng kết kiến thức về sản vật địa phương dành riêng cho học sinh.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pt-3 border-t border-slate-100">
              <span className="text-xs text-slate-500 font-mono-code">
                {progress.finalChallengeBestScore !== null
                  ? `Điểm cao nhất: ${progress.finalChallengeBestScore}/10`
                  : 'Vượt qua thử thách'}
              </span>
              <button
                type="button"
                onClick={() => onNavigateStation('thu-thach', 'THU_THACH')}
                className="w-full sm:w-auto text-center px-4 py-2 bg-slate-900 hover:bg-emerald-800 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Vượt qua thử thách &rarr;
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* KHU VỰC CÂU HỎI KIỂM CHỨNG THÔNG TIN TRANG CHỦ (4 CÂU TỪ INDEX.HTML) */}
      <section aria-labelledby="home-quiz-heading" className="pt-2">
        <div
          className={`bg-emerald-50/85 backdrop-blur-sm border border-emerald-200 rounded-3xl p-6 sm:p-10 transition-all ${
            cardAnim === 'shake' ? 'animate-shake border-red-400' : ''
          } ${cardAnim === 'glow' ? 'animate-glow border-emerald-500' : ''}`}
        >
          {quizState === 'idle' && (
            <div className="text-center max-w-xl mx-auto space-y-4 py-4">
              <div className="text-4xl" aria-hidden="true">
                🔍
              </div>
              <h2 id="home-quiz-heading" className="text-2xl font-extrabold text-emerald-900 tracking-tight">
                KIỂM CHỨNG THÔNG TIN
              </h2>
              <p className="text-base text-slate-700">
                Bạn có dễ bị đánh lừa bởi những thông tin trên mạng không?
              </p>
              {progress.homeQuizBestScore !== null && (
                <p className="text-xs font-semibold text-emerald-800 font-mono-code">
                  Kết quả gần nhất của bạn: {progress.homeQuizBestScore}/4 câu đúng
                </p>
              )}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleStartQuiz}
                  className="px-8 py-3.5 bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-bold rounded-xl transition-colors"
                >
                  BẮT ĐẦU
                </button>
              </div>
            </div>
          )}

          {quizState === 'playing' && (
            <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="text-sm font-extrabold text-emerald-800 font-mono-code">
                  CÂU {currentIdx + 1}/{HOME_VERIFICATION_QUIZ.length}
                </span>
                <span className="text-xs text-slate-500">Tình huống mạng xã hội</span>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1.5">
                <div className="text-xs font-bold text-slate-500">
                  📱 BÀI ĐĂNG TRÊN MẠNG · 🌿 SẢN PHẨM ĐỊA PHƯƠNG
                </div>
                <p className="text-sm font-medium text-slate-800 italic">
                  “100% nguyên chất – OCOP 4 sao – hàng nghìn khách hàng tin dùng – tốt cho sức khỏe!”
                </p>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                {currentQ.question}
              </h3>

              <div className="space-y-3">
                {currentQ.options.map((optText, idx) => {
                  const isChosen = selectedOpt === idx;
                  const isCorrectOpt = idx === currentQ.correctIndex;
                  let btnStyle =
                    'bg-white border-slate-200 text-slate-800 hover:border-emerald-600 hover:bg-slate-50';

                  if (selectedOpt !== null) {
                    if (isChosen && isCorrectOpt) {
                      btnStyle = 'bg-emerald-50 border-emerald-600 text-emerald-950 font-bold animate-pop';
                    } else if (isChosen && !isCorrectOpt) {
                      btnStyle = 'bg-red-50 border-red-500 text-red-900 font-semibold';
                    } else if (isCorrectOpt) {
                      btnStyle = 'bg-emerald-50/70 border-emerald-500 text-emerald-900 font-bold';
                    } else {
                      btnStyle = 'bg-slate-50 border-slate-200 text-slate-400';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={selectedOpt !== null}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full text-left px-4 py-3.5 rounded-xl border-2 text-sm transition-all flex items-center justify-between gap-3 ${btnStyle}`}
                    >
                      <span>
                        <strong>{prefix[idx]}.</strong> {optText}
                      </span>
                      {selectedOpt !== null && isChosen && isCorrectOpt && <span>✅</span>}
                      {selectedOpt !== null && isChosen && !isCorrectOpt && <span>❌</span>}
                      {selectedOpt !== null && !isChosen && isCorrectOpt && <span>✅</span>}
                    </button>
                  );
                })}
              </div>

              {selectedOpt !== null && (
                <div
                  className={`p-4 rounded-xl text-sm font-medium ${
                    selectedOpt === currentQ.correctIndex
                      ? 'bg-emerald-50 text-emerald-900 border border-emerald-300'
                      : 'bg-sky-50 text-sky-950 border border-sky-200'
                  }`}
                >
                  {selectedOpt === currentQ.correctIndex ? (
                    <p>
                      <strong>✅ Chính xác!</strong> {currentQ.explain}
                    </p>
                  ) : (
                    <p>
                      <strong>❌ Chưa đúng.</strong> Đáp án đúng là:{' '}
                      <strong className="text-emerald-900">
                        {prefix[currentQ.correctIndex]}. {currentQ.options[currentQ.correctIndex]}
                      </strong>
                      . {currentQ.explain}
                    </p>
                  )}
                </div>
              )}

              {selectedOpt !== null && (
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="w-full py-3.5 bg-slate-900 hover:bg-emerald-900 text-white text-sm font-bold rounded-xl transition-colors"
                >
                  {currentIdx === HOME_VERIFICATION_QUIZ.length - 1
                    ? 'XEM KẾT QUẢ'
                    : 'CÂU TIẾP THEO →'}
                </button>
              )}
            </div>
          )}

          {quizState === 'finished' && (
            <div className="text-center max-w-xl mx-auto space-y-4 py-4">
              <div className="text-4xl" aria-hidden="true">
                🎉
              </div>
              <h2 className="text-2xl font-extrabold text-emerald-900">HOÀN THÀNH!</h2>
              <div className="text-5xl font-black text-emerald-700 font-mono-code">
                {score}/{HOME_VERIFICATION_QUIZ.length}
              </div>
              <p className="text-sm text-slate-700">
                Hãy luôn kiểm tra nguồn thông tin trước khi tin hoặc chia sẻ.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleStartQuiz}
                  className="px-6 py-3 bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-semibold rounded-xl transition-colors"
                >
                  LÀM LẠI
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateStation('nhan-dien', 'NHAN_DIEN_FROM_QUIZ')}
                  className="px-6 py-3 bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold rounded-xl transition-colors"
                >
                  🐝 Mở Trạm 1: Nhận Diện OCOP &rarr;
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
      </div>
    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  GraduationCap, 
  Video, 
  PenTool, 
  MonitorPlay, 
  Mail, 
  Instagram, 
  Youtube, 
  Linkedin, 
  ChevronDown,
  Menu,
  X,
  Moon,
  Sun,
  Globe,
  Figma,
  LineChart
} from 'lucide-react';

const translations = {
  tr: {
    nav: [
      { name: 'Ana Sayfa', href: '#home' },
      { name: 'Özgeçmiş', href: '#resume' },
      { name: 'Yetenekler', href: '#skills' },
      { name: 'İletişim', href: '#contact' },
    ],
    heroTag: 'İçerik Üreticisi & İletişim Öğrencisi',
    heroTitle: 'Arif Karaca',
    heroDesc: "Üsküdar Üniversitesi'nde Yeni Medya ve İletişim okuyorum. Video kurgu ve görsel tasarımla yaratıcı içerikler üretiyorum.",
    btnContact: 'Benimle İletişime Geç',
    btnResume: 'Özgeçmişimi İncele',
    resumeTitle: 'Özgeçmiş',
    eduTitle: 'Eğitim',
    uniName: 'Üsküdar Üniversitesi',
    uniMajor: 'Yeni Medya ve İletişim',
    uniStatus: '3. Sınıf Öğrencisi • Devam Ediyor',
    uniDesc: 'Dijital medya, iletişim stratejileri, içerik üretimi ve yeni nesil yayıncılık üzerine akademik eğitim alıyorum. Teorik bilgilerimi pratik projelerle destekleyerek medya sektörüne hazırlanıyorum.',
    expTitle: 'Deneyim',
    expRole: 'İçerik Üreticisi',
    expType: 'Serbest Çalışan (Freelance) & Kişisel Projeler',
    expDesc: 'Kendi sosyal medya hesaplarım için düzenli olarak yaratıcı içerikler üretiyor, video kurgu ve görsel tasarım süreçlerini baştan sona yönetiyorum. Trendleri takip ederek etkileşim odaklı dijital stratejiler geliştiriyorum.',
    skillsTitle: 'Yetenekler & Araçlar',
    skillsDesc: 'İçerik üretim sürecinde aktif olarak kullandığım ve uzmanlaştığım dijital araçlar.',
    prDesc: 'Profesyonel video kurgusu, renk düzenlemesi (color grading), ses miksajı ve dinamik geçiş efektleri ile akıcı videolar hazırlama.',
    ccDesc: 'TikTok, Reels ve Shorts için hızlı, trendlere uygun ve dikkat çekici kısa formatlı (short-form) video kurguları.',
    cvDesc: 'Sosyal medya gönderileri, hikaye tasarımları, YouTube küçük resimleri (thumbnail) ve kurumsal sunum tasarımları.',
    figmaDesc: 'Kullanıcı arayüzü (UI) tasarımı, prototipleme ve web/mobil tasarımları için modern çözümler.',
    rstudioDesc: 'Veri analizi, istatistiksel modelleme ve veri görselleştirme projeleri.',
    contactTitle: 'İletişime Geçin',
    contactDesc: 'Yeni projeler, işbirlikleri veya sadece merhaba demek için bana ulaşabilirsiniz. Sosyal medya hesaplarımı takip ederek ürettiğim içeriklere göz atabilirsiniz.',
    footer: `© ${new Date().getFullYear()} Arif Karaca. Tüm hakları saklıdır.`
  },
  en: {
    nav: [
      { name: 'Home', href: '#home' },
      { name: 'Resume', href: '#resume' },
      { name: 'Skills', href: '#skills' },
      { name: 'Contact', href: '#contact' },
    ],
    heroTag: 'Content Creator & Communication Student',
    heroTitle: 'Arif Karaca',
    heroDesc: "I am studying New Media and Communication at Üsküdar University. I create creative content through video editing and visual design.",
    btnContact: 'Get in Touch',
    btnResume: 'View My Resume',
    resumeTitle: 'Resume',
    eduTitle: 'Education',
    uniName: 'Üsküdar University',
    uniMajor: 'New Media and Communication',
    uniStatus: '3rd Year Student • Ongoing',
    uniDesc: 'Receiving academic education on digital media, communication strategies, content creation, and next-generation broadcasting. Preparing for the media sector by supporting theoretical knowledge with practical projects.',
    expTitle: 'Experience',
    expRole: 'Content Creator',
    expType: 'Freelance & Personal Projects',
    expDesc: 'Regularly producing creative content for my own social media accounts, managing video editing and visual design processes from start to finish. Developing engagement-oriented digital strategies by following trends.',
    skillsTitle: 'Skills & Tools',
    skillsDesc: 'Digital tools I actively use and specialize in during the content creation process.',
    prDesc: 'Professional video editing, color grading, audio mixing, and creating smooth videos with dynamic transition effects.',
    ccDesc: 'Fast, trendy, and eye-catching short-form video edits for TikTok, Reels, and Shorts.',
    cvDesc: 'Social media posts, story designs, YouTube thumbnails, and corporate presentation designs.',
    figmaDesc: 'Modern solutions for user interface (UI) design, prototyping, and web/mobile designs.',
    rstudioDesc: 'Data analysis, statistical modeling, and data visualization projects.',
    contactTitle: 'Get in Touch',
    contactDesc: 'You can reach out to me for new projects, collaborations, or just to say hi. You can check out the content I produce by following my social media accounts.',
    footer: `© ${new Date().getFullYear()} Arif Karaca. All rights reserved.`
  }
};

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lang, setLang] = useState<'tr' | 'en'>('tr');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const t = translations[lang];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLang = () => {
    setLang(prev => prev === 'tr' ? 'en' : 'tr');
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 selection:bg-indigo-500/30 ${
      theme === 'dark' ? 'bg-slate-950 text-slate-50' : 'bg-zinc-50 text-zinc-900'
    }`}>
      {/* Navigation */}
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled 
            ? theme === 'dark' 
              ? 'bg-slate-950/90 backdrop-blur-md border-b border-slate-800 py-4 shadow-sm' 
              : 'bg-white/90 backdrop-blur-md border-b border-zinc-200 py-4 shadow-sm' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <a href="#home" className={`text-xl font-display font-bold tracking-tight ${theme === 'dark' ? 'text-white' : 'text-zinc-900'}`}>
            Arif<span className="text-indigo-500">Karaca.</span>
          </a>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {t.nav.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  theme === 'dark' ? 'text-slate-400 hover:text-indigo-400' : 'text-zinc-600 hover:text-indigo-600'
                }`}
              >
                {link.name}
              </a>
            ))}
            
            {/* Toggles */}
            <div className="flex items-center gap-4 ml-4 pl-4 border-l border-zinc-300 dark:border-slate-700">
              <button 
                onClick={toggleLang}
                className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
                  theme === 'dark' ? 'text-slate-300 hover:text-white' : 'text-zinc-600 hover:text-zinc-900'
                }`}
                title="Change Language"
              >
                <Globe size={16} />
                {lang === 'tr' ? 'EN' : 'TR'}
              </button>
              <button 
                onClick={toggleTheme}
                className={`p-1.5 rounded-full transition-colors ${
                  theme === 'dark' ? 'text-slate-300 hover:text-white hover:bg-slate-800' : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200'
                }`}
                title="Toggle Theme"
              >
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>
          </div>

          {/* Mobile Nav Toggle & Controls */}
          <div className="flex items-center gap-4 md:hidden">
            <button onClick={toggleLang} className={theme === 'dark' ? 'text-slate-300' : 'text-zinc-600'}>
              <Globe size={20} />
            </button>
            <button onClick={toggleTheme} className={theme === 'dark' ? 'text-slate-300' : 'text-zinc-600'}>
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button 
              className={theme === 'dark' ? 'text-slate-300 hover:text-white' : 'text-zinc-600 hover:text-zinc-900'}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Menu */}
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`md:hidden absolute top-full left-0 w-full border-b py-4 px-6 flex flex-col gap-4 shadow-xl ${
              theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-zinc-200'
            }`}
          >
            {t.nav.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-base font-medium transition-colors ${
                  theme === 'dark' ? 'text-slate-300 hover:text-indigo-400' : 'text-zinc-700 hover:text-indigo-600'
                }`}
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background decorative elements */}
        <div className={`absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[120px] -z-10 ${
          theme === 'dark' ? 'bg-indigo-600/20' : 'bg-indigo-300/30'
        }`} />
        <div className={`absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-[120px] -z-10 ${
          theme === 'dark' ? 'bg-purple-600/20' : 'bg-purple-300/30'
        }`} />

        <div className="max-w-6xl mx-auto px-6 w-full flex flex-col-reverse md:flex-row items-center justify-between gap-12">
          
          {/* Text Content */}
          <div className="flex-1 text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className={`inline-block py-1 px-3 rounded-full border text-sm font-medium mb-6 ${
                theme === 'dark' ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400' : 'bg-indigo-50 border-indigo-100 text-indigo-600'
              }`}>
                {t.heroTag}
              </span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className={`text-5xl md:text-7xl font-display font-bold tracking-tight mb-6 leading-tight ${
                theme === 'dark' ? 'text-white' : 'text-zinc-900'
              }`}
            >
              {t.heroTitle}
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className={`text-lg mb-10 max-w-xl mx-auto md:mx-0 leading-relaxed ${
                theme === 'dark' ? 'text-slate-400' : 'text-zinc-600'
              }`}
            >
              {t.heroDesc}
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4"
            >
              <a 
                href="#contact" 
                className="px-8 py-4 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition-colors w-full sm:w-auto text-center shadow-md shadow-indigo-500/20"
              >
                {t.btnContact}
              </a>
              <a 
                href="#resume" 
                className={`px-8 py-4 rounded-full font-medium transition-colors w-full sm:w-auto border text-center shadow-sm ${
                  theme === 'dark' ? 'bg-slate-900 hover:bg-slate-800 text-white border-slate-700' : 'bg-white hover:bg-zinc-50 text-zinc-900 border-zinc-200'
                }`}
              >
                {t.btnResume}
              </a>
            </motion.div>
          </div>

          {/* Profile Picture */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 flex justify-center md:justify-end"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full blur-2xl opacity-20 animate-pulse"></div>
              <img 
                src="https://i.imgur.com/ydh8enA.jpg" 
                alt="Arif Karaca" 
                className={`relative w-full h-full object-cover rounded-full border-4 shadow-xl ${
                  theme === 'dark' ? 'border-slate-800' : 'border-white'
                }`}
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className={`absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce ${
            theme === 'dark' ? 'text-slate-500' : 'text-zinc-400'
          }`}
        >
          <ChevronDown size={24} />
        </motion.div>
      </section>

      {/* Resume Section */}
      <section id="resume" className={`py-24 border-y ${
        theme === 'dark' ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-zinc-200'
      }`}>
        <div className="max-w-4xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className={`text-3xl md:text-4xl font-display font-bold mb-4 ${
              theme === 'dark' ? 'text-white' : 'text-zinc-900'
            }`}>{t.resumeTitle}</h2>
            <div className="w-20 h-1 bg-indigo-500 rounded-full"></div>
          </motion.div>

          <div className="space-y-12">
            {/* Education */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative pl-8 md:pl-0"
            >
              <div className="md:grid md:grid-cols-4 gap-8">
                <div className="md:col-span-1 mb-4 md:mb-0">
                  <span className={`font-medium font-display ${theme === 'dark' ? 'text-indigo-400' : 'text-indigo-600'}`}>
                    {t.eduTitle}
                  </span>
                </div>
                <div className="md:col-span-3 relative">
                  {/* Timeline line for mobile */}
                  <div className={`absolute -left-8 top-2 bottom-0 w-px md:hidden ${
                    theme === 'dark' ? 'bg-slate-800' : 'bg-zinc-200'
                  }`}></div>
                  
                  <div className="relative">
                    {/* Timeline dot */}
                    <div className={`absolute -left-[37px] md:-left-4 top-1.5 w-3 h-3 rounded-full bg-indigo-500 ring-4 ${
                      theme === 'dark' ? 'ring-slate-950' : 'ring-white'
                    }`}></div>
                    
                    <div className={`border rounded-2xl p-6 transition-colors shadow-sm ${
                      theme === 'dark' ? 'bg-slate-900 border-slate-800 hover:border-indigo-500/50' : 'bg-zinc-50 border-zinc-200 hover:border-indigo-300'
                    }`}>
                      <div className="flex items-center gap-3 mb-2">
                        <GraduationCap className={theme === 'dark' ? 'text-indigo-400' : 'text-indigo-600'} size={24} />
                        <h3 className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-zinc-900'}`}>
                          {t.uniName}
                        </h3>
                      </div>
                      <p className={`text-lg mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-zinc-700'}`}>
                        {t.uniMajor}
                      </p>
                      <p className={`text-sm mb-4 ${theme === 'dark' ? 'text-slate-500' : 'text-zinc-500'}`}>
                        {t.uniStatus}
                      </p>
                      <p className={`leading-relaxed ${theme === 'dark' ? 'text-slate-400' : 'text-zinc-600'}`}>
                        {t.uniDesc}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Experience / Content Creation */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative pl-8 md:pl-0"
            >
              <div className="md:grid md:grid-cols-4 gap-8">
                <div className="md:col-span-1 mb-4 md:mb-0">
                  <span className={`font-medium font-display ${theme === 'dark' ? 'text-indigo-400' : 'text-indigo-600'}`}>
                    {t.expTitle}
                  </span>
                </div>
                <div className="md:col-span-3 relative">
                  {/* Timeline line for mobile */}
                  <div className={`absolute -left-8 top-2 bottom-0 w-px md:hidden ${
                    theme === 'dark' ? 'bg-slate-800' : 'bg-zinc-200'
                  }`}></div>
                  
                  <div className="relative">
                    {/* Timeline dot */}
                    <div className={`absolute -left-[37px] md:-left-4 top-1.5 w-3 h-3 rounded-full ring-4 ${
                      theme === 'dark' ? 'bg-slate-600 ring-slate-950' : 'bg-zinc-300 ring-white'
                    }`}></div>
                    
                    <div className={`border rounded-2xl p-6 transition-colors shadow-sm ${
                      theme === 'dark' ? 'bg-slate-900 border-slate-800 hover:border-indigo-500/50' : 'bg-zinc-50 border-zinc-200 hover:border-indigo-300'
                    }`}>
                      <div className="flex items-center gap-3 mb-2">
                        <MonitorPlay className={theme === 'dark' ? 'text-indigo-400' : 'text-indigo-600'} size={24} />
                        <h3 className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-zinc-900'}`}>
                          {t.expRole}
                        </h3>
                      </div>
                      <p className={`text-lg mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-zinc-700'}`}>
                        {t.expType}
                      </p>
                      <p className={`leading-relaxed ${theme === 'dark' ? 'text-slate-400' : 'text-zinc-600'}`}>
                        {t.expDesc}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className={`py-24 ${theme === 'dark' ? 'bg-slate-950' : 'bg-zinc-50'}`}>
        <div className="max-w-6xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center md:text-left"
          >
            <h2 className={`text-3xl md:text-4xl font-display font-bold mb-4 ${
              theme === 'dark' ? 'text-white' : 'text-zinc-900'
            }`}>{t.skillsTitle}</h2>
            <div className="w-20 h-1 bg-indigo-500 rounded-full mx-auto md:mx-0"></div>
            <p className={`mt-6 max-w-2xl ${theme === 'dark' ? 'text-slate-400' : 'text-zinc-600'}`}>
              {t.skillsDesc}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Premiere Pro */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className={`border rounded-2xl p-8 transition-all group ${
                theme === 'dark' ? 'bg-slate-900 border-slate-800 hover:bg-slate-800/80' : 'bg-white border-zinc-200 hover:shadow-md'
              }`}
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${
                theme === 'dark' ? 'bg-[#00005c]' : 'bg-[#00005c]/10'
              }`}>
                <Video className={theme === 'dark' ? 'text-[#9999ff]' : 'text-[#00005c]'} size={28} />
              </div>
              <h3 className={`text-xl font-bold mb-3 ${theme === 'dark' ? 'text-white' : 'text-zinc-900'}`}>Adobe Premiere Pro</h3>
              <p className={`leading-relaxed ${theme === 'dark' ? 'text-slate-400' : 'text-zinc-600'}`}>
                {t.prDesc}
              </p>
            </motion.div>

            {/* CapCut */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className={`border rounded-2xl p-8 transition-all group ${
                theme === 'dark' ? 'bg-slate-900 border-slate-800 hover:bg-slate-800/80' : 'bg-white border-zinc-200 hover:shadow-md'
              }`}
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${
                theme === 'dark' ? 'bg-slate-100' : 'bg-zinc-100'
              }`}>
                <MonitorPlay className="text-zinc-900" size={28} />
              </div>
              <h3 className={`text-xl font-bold mb-3 ${theme === 'dark' ? 'text-white' : 'text-zinc-900'}`}>CapCut</h3>
              <p className={`leading-relaxed ${theme === 'dark' ? 'text-slate-400' : 'text-zinc-600'}`}>
                {t.ccDesc}
              </p>
            </motion.div>

            {/* Canva */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className={`border rounded-2xl p-8 transition-all group ${
                theme === 'dark' ? 'bg-slate-900 border-slate-800 hover:bg-slate-800/80' : 'bg-white border-zinc-200 hover:shadow-md'
              }`}
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${
                theme === 'dark' ? 'bg-gradient-to-tr from-[#00C4CC] to-[#7D2AE8]' : 'bg-gradient-to-tr from-[#00C4CC]/20 to-[#7D2AE8]/20'
              }`}>
                <PenTool className={theme === 'dark' ? 'text-white' : 'text-[#7D2AE8]'} size={28} />
              </div>
              <h3 className={`text-xl font-bold mb-3 ${theme === 'dark' ? 'text-white' : 'text-zinc-900'}`}>Canva</h3>
              <p className={`leading-relaxed ${theme === 'dark' ? 'text-slate-400' : 'text-zinc-600'}`}>
                {t.cvDesc}
              </p>
            </motion.div>

            {/* Figma */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className={`border rounded-2xl p-8 transition-all group ${
                theme === 'dark' ? 'bg-slate-900 border-slate-800 hover:bg-slate-800/80' : 'bg-white border-zinc-200 hover:shadow-md'
              }`}
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${
                theme === 'dark' ? 'bg-[#F24E1E]/20' : 'bg-[#F24E1E]/10'
              }`}>
                <Figma className={theme === 'dark' ? 'text-[#F24E1E]' : 'text-[#F24E1E]'} size={28} />
              </div>
              <h3 className={`text-xl font-bold mb-3 ${theme === 'dark' ? 'text-white' : 'text-zinc-900'}`}>Figma</h3>
              <p className={`leading-relaxed ${theme === 'dark' ? 'text-slate-400' : 'text-zinc-600'}`}>
                {t.figmaDesc}
              </p>
            </motion.div>

            {/* R Studio */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className={`border rounded-2xl p-8 transition-all group ${
                theme === 'dark' ? 'bg-slate-900 border-slate-800 hover:bg-slate-800/80' : 'bg-white border-zinc-200 hover:shadow-md'
              }`}
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${
                theme === 'dark' ? 'bg-[#276DC3]/20' : 'bg-[#276DC3]/10'
              }`}>
                <LineChart className={theme === 'dark' ? 'text-[#4D8EE1]' : 'text-[#276DC3]'} size={28} />
              </div>
              <h3 className={`text-xl font-bold mb-3 ${theme === 'dark' ? 'text-white' : 'text-zinc-900'}`}>R Studio</h3>
              <p className={`leading-relaxed ${theme === 'dark' ? 'text-slate-400' : 'text-zinc-600'}`}>
                {t.rstudioDesc}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`py-24 border-t ${
        theme === 'dark' ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-zinc-200'
      }`}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className={`text-3xl md:text-4xl font-display font-bold mb-6 ${
              theme === 'dark' ? 'text-white' : 'text-zinc-900'
            }`}>{t.contactTitle}</h2>
            <p className={`text-lg mb-10 max-w-2xl mx-auto ${theme === 'dark' ? 'text-slate-400' : 'text-zinc-600'}`}>
              {t.contactDesc}
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <a 
                href="mailto:arifkrc001905@gmail.com" 
                className={`flex items-center gap-3 px-6 py-4 rounded-xl transition-colors border shadow-sm ${
                  theme === 'dark' ? 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-white' : 'bg-zinc-50 hover:bg-zinc-100 border-zinc-200 text-zinc-900'
                }`}
              >
                <Mail className={theme === 'dark' ? 'text-indigo-400' : 'text-indigo-600'} size={20} />
                <span className="font-medium">arifkrc001905@gmail.com</span>
              </a>
            </div>

            <div className="flex justify-center gap-6">
              <a href="#" className={`w-14 h-14 rounded-full border flex items-center justify-center transition-all hover:scale-110 shadow-sm ${
                theme === 'dark' ? 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white hover:bg-indigo-600 hover:border-indigo-600' : 'bg-zinc-50 border-zinc-200 text-zinc-600 hover:text-white hover:bg-indigo-600 hover:border-indigo-600'
              }`}>
                <Instagram size={24} />
              </a>
              <a href="#" className={`w-14 h-14 rounded-full border flex items-center justify-center transition-all hover:scale-110 shadow-sm ${
                theme === 'dark' ? 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white hover:bg-red-600 hover:border-red-600' : 'bg-zinc-50 border-zinc-200 text-zinc-600 hover:text-white hover:bg-red-600 hover:border-red-600'
              }`}>
                <Youtube size={24} />
              </a>
              <a href="#" className={`w-14 h-14 rounded-full border flex items-center justify-center transition-all hover:scale-110 shadow-sm ${
                theme === 'dark' ? 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white hover:bg-blue-600 hover:border-blue-600' : 'bg-zinc-50 border-zinc-200 text-zinc-600 hover:text-white hover:bg-blue-600 hover:border-blue-600'
              }`}>
                <Linkedin size={24} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-8 text-center border-t text-sm ${
        theme === 'dark' ? 'bg-slate-950 border-slate-800 text-slate-500' : 'bg-zinc-50 border-zinc-200 text-zinc-500'
      }`}>
        <p>{t.footer}</p>
      </footer>
    </div>
  );
}

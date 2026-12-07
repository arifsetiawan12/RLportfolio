import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
    ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BriefcaseBusiness,
    FileText, GraduationCap, Heart, Layers, Mail, Menu, School, Sparkles, Users, X,
} from 'lucide-react';
import { profile } from './data/profile';
import { skills, softSkills } from './data/skills';
import { projects } from './data/projects';
import { activityGalleries } from './data/activityGalleries';
import { attachments } from './data/attachments';

const navigation = [
    ['beranda', 'Beranda'],
    ['keahlian', 'Keahlian'],
    ['proyek', 'Project'],
    ['lampiran', 'Attachment'],
    ['tentang', 'Tentang'],
];

const skillLogos = [
    { src: 'service-counseling.png', alt: 'Logo layanan konseling' },
    { src: 'service-assessment.png', alt: 'Logo asesmen dan pemahaman peserta didik' },
    { src: 'service-career.png', alt: 'Logo pengembangan diri dan karier' },
    { src: 'service-digital.png', alt: 'Logo digital dan administrasi' },
];
const projectIcons = [Users, GraduationCap, Layers, Sparkles];
const projectTitles = [
    'Praktik Layanan BK',
    'Penelitian & Skripsi',
    'Media Bimbingan',
    'Seminar & Pelatihan',
];
const projectDescriptions = [
    'Pengalaman merancang layanan bimbingan yang mendukung perkembangan peserta didik.',
    'Kajian akademik tentang kebutuhan dan perkembangan peserta didik.',
    'Materi kreatif untuk mendukung proses bimbingan dan pengembangan diri.',
    'Ruang belajar, berbagi wawasan, dan mengembangkan kompetensi.',
];

const focusAreas = [
    { icon: Heart, title: 'Konseling individu', detail: 'Ruang aman untuk mengenali diri.' },
    { icon: Users, title: 'Bimbingan kelompok', detail: 'Belajar dan tumbuh bersama.' },
    { icon: BriefcaseBusiness, title: 'Eksplorasi karier', detail: 'Menemukan arah dan potensi.' },
    { icon: School, title: 'Asesmen peserta didik', detail: 'Memahami kebutuhan secara utuh.' },
];

function Reveal({ children, className = '', delay = 0 }) {
    const reduceMotion = useReducedMotion();

    return (
        <motion.div
            className={className}
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.68, delay, ease: [0.22, 1, 0.36, 1] }}
        >
            {children}
        </motion.div>
    );
}

function SectionIntro({ headingId, number, eyebrow, title, accent, description, light = false }) {
    const reduceMotion = useReducedMotion();
    const introAnimation = (delay) => (reduceMotion
        ? {}
        : {
            initial: { opacity: 0, y: 12 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, amount: 0.18 },
            transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
        });

    return (
        <Reveal className={light ? 'section-intro section-intro-light' : 'section-intro'}>
            <motion.p className="section-eyebrow" {...introAnimation(0)}>
                <span>{number}</span>{eyebrow}
            </motion.p>
            <motion.h2 id={headingId} {...introAnimation(0.08)}>
                {title}<br /><strong>{accent}</strong>
            </motion.h2>
            <motion.p className="section-description" {...introAnimation(0.16)}>{description}</motion.p>
        </Reveal>
    );
}

function CertificateArtwork({ certificate }) {
    return (
        <div className="certificate-art">
            <img src={certificate.preview} alt={certificate.name} draggable="false" />
        </div>
    );
}

function CertificateCarousel({ certificates, reduceMotion }) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [direction, setDirection] = useState(1);
    const activeCertificate = certificates[activeIndex];
    const nextCertificates = [1, 2].map((offset) => certificates[(activeIndex + offset) % certificates.length]);

    const move = (step) => {
        setDirection(step);
        setActiveIndex((index) => (index + step + certificates.length) % certificates.length);
    };

    const handleDragEnd = (_, info) => {
        if (info.offset.x < -70) move(1);
        if (info.offset.x > 70) move(-1);
    };

    return (
        <div className="certificate-carousel" role="region" aria-roledescription="carousel" aria-label="Sertifikat pelatihan">
            <div className="certificate-stage" aria-live="polite">
                {nextCertificates.map((certificate, index) => (
                    <div className={`certificate-card certificate-card-back certificate-card-back-${index + 1}`} key={`${certificate.id}-${index}`} aria-hidden="true">
                        <CertificateArtwork certificate={certificate} />
                    </div>
                ))}
                <AnimatePresence initial={false} mode="popLayout" custom={direction}>
                    <motion.article
                        className="certificate-card certificate-card-front"
                        key={activeCertificate.id}
                        custom={direction}
                        initial={reduceMotion ? false : { opacity: 0, x: direction * 80, rotateY: direction * 12, scale: 0.96 }}
                        animate={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
                        exit={reduceMotion ? undefined : { opacity: 0, x: direction * -100, rotateY: direction * -14, scale: 0.95 }}
                        transition={{ duration: reduceMotion ? 0 : 0.52, ease: [0.22, 1, 0.36, 1] }}
                        drag={reduceMotion ? false : 'x'}
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0.14}
                        onDragEnd={handleDragEnd}
                        whileDrag={reduceMotion ? undefined : { cursor: 'grabbing', scale: 1.02 }}
                        aria-label={`Sertifikat: ${activeCertificate.name}`}
                    >
                        <CertificateArtwork certificate={activeCertificate} />
                    </motion.article>
                </AnimatePresence>
            </div>

            <div className="certificate-carousel-footer">
                <div className="certificate-current">
                    <span>SERTIFIKAT {String(activeIndex + 1).padStart(2, '0')} / {String(certificates.length).padStart(2, '0')}</span>
                    <strong>{activeCertificate.name}</strong>
                    <small>{activeCertificate.size}</small>
                </div>
                <div className="certificate-controls">
                    <button className="certificate-nav-button" type="button" aria-label="Sertifikat sebelumnya" onClick={() => move(-1)}>
                        <ArrowLeft size={17} />
                    </button>
                    <div className="certificate-pagination" aria-label="Pilih sertifikat">
                        {certificates.map((certificate, index) => (
                            <button
                                type="button"
                                key={certificate.id}
                                className={index === activeIndex ? 'is-active' : ''}
                                aria-label={`Tampilkan sertifikat ${index + 1}: ${certificate.name}`}
                                aria-current={index === activeIndex ? 'true' : undefined}
                                onClick={() => {
                                    setDirection(index > activeIndex ? 1 : -1);
                                    setActiveIndex(index);
                                }}
                            />
                        ))}
                    </div>
                    <button className="certificate-nav-button" type="button" aria-label="Sertifikat berikutnya" onClick={() => move(1)}>
                        <ArrowRight size={17} />
                    </button>
                </div>
                <a className="certificate-open-link" href={activeCertificate.file} target="_blank" rel="noopener noreferrer">
                    Lihat PDF <ArrowUpRight size={16} />
                </a>
            </div>
            <p className="certificate-swipe-hint"><ArrowLeft size={13} /> Geser kartu atau gunakan tombol untuk melihat sertifikat lainnya <ArrowRight size={13} /></p>
        </div>
    );
}

function ActivityPhotoCarousel({ album, reduceMotion }) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [direction, setDirection] = useState(1);
    const nextPhotos = [1, 2].map((offset) => album.photos[(activeIndex + offset) % album.photos.length]);

    const move = (step) => {
        setDirection(step);
        setActiveIndex((index) => (index + step + album.photos.length) % album.photos.length);
    };

    const handleDragEnd = (_, info) => {
        if (info.offset.x < -70) move(1);
        if (info.offset.x > 70) move(-1);
    };

    const photoAlt = (index) => `${album.title} - foto ${index + 1}`;

    return (
        <article className="activity-gallery">
            <header className="activity-gallery-header">
                <div>
                    <span>{album.eyebrow}</span>
                    <h3>{album.title}</h3>
                    <p>{album.description}</p>
                </div>
                <span className="activity-gallery-count">{String(album.photos.length).padStart(2, '0')} FOTO</span>
            </header>
            <div className="activity-carousel" role="region" aria-roledescription="carousel" aria-label={album.title}>
                <div className="activity-stage" aria-live="polite">
                    {nextPhotos.map((photo, index) => (
                        <div
                            className={`certificate-card certificate-card-back certificate-card-back-${index + 1} activity-photo-card`}
                            key={`${photo}-${index}`}
                            aria-hidden="true"
                        >
                            <div className="activity-photo-frame">
                                <img src={photo} alt="" draggable="false" />
                            </div>
                        </div>
                    ))}
                    <AnimatePresence initial={false} mode="popLayout" custom={direction}>
                        <motion.article
                            className="certificate-card certificate-card-front activity-photo-card"
                            key={album.photos[activeIndex]}
                            custom={direction}
                            initial={reduceMotion ? false : { opacity: 0, x: direction * 80, rotateY: direction * 12, scale: 0.96 }}
                            animate={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
                            exit={reduceMotion ? undefined : { opacity: 0, x: direction * -100, rotateY: direction * -14, scale: 0.95 }}
                            transition={{ duration: reduceMotion ? 0 : 0.52, ease: [0.22, 1, 0.36, 1] }}
                            drag={reduceMotion ? false : 'x'}
                            dragConstraints={{ left: 0, right: 0 }}
                            dragElastic={0.14}
                            onDragEnd={handleDragEnd}
                            whileDrag={reduceMotion ? undefined : { cursor: 'grabbing', scale: 1.02 }}
                            aria-label={photoAlt(activeIndex)}
                        >
                            <div className="activity-photo-frame">
                                <img src={album.photos[activeIndex]} alt={photoAlt(activeIndex)} draggable="false" />
                            </div>
                        </motion.article>
                    </AnimatePresence>
                </div>
                <div className="activity-gallery-footer">
                    <div className="certificate-current">
                        <span>FOTO {String(activeIndex + 1).padStart(2, '0')} / {String(album.photos.length).padStart(2, '0')}</span>
                        <strong>{album.title}</strong>
                        <small>Geser atau pilih tombol untuk melihat foto</small>
                    </div>
                    <div className="certificate-controls">
                        <button className="certificate-nav-button" type="button" aria-label={`Foto sebelumnya: ${album.title}`} onClick={() => move(-1)}>
                            <ArrowLeft size={17} />
                        </button>
                        <div className="certificate-pagination" aria-label={`Pilih foto: ${album.title}`}>
                            {album.photos.map((photo, index) => (
                                <button
                                    type="button"
                                    key={photo}
                                    className={index === activeIndex ? 'is-active' : ''}
                                    aria-label={`Tampilkan ${photoAlt(index)}`}
                                    aria-current={index === activeIndex ? 'true' : undefined}
                                    onClick={() => {
                                        setDirection(index > activeIndex ? 1 : -1);
                                        setActiveIndex(index);
                                    }}
                                />
                            ))}
                        </div>
                        <button className="certificate-nav-button" type="button" aria-label={`Foto berikutnya: ${album.title}`} onClick={() => move(1)}>
                            <ArrowRight size={17} />
                        </button>
                    </div>
                </div>
            </div>
        </article>
    );
}

export default function Portfolio() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('beranda');
    const reduceMotion = useReducedMotion();
    const certificates = attachments.filter((attachment) => attachment.group === 'Sertifikat');
    const otherAttachments = attachments.filter((attachment) => attachment.group !== 'Sertifikat');

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => entries.forEach((entry) => {
                if (entry.isIntersecting) setActiveSection(entry.target.id);
            }),
            { rootMargin: '-28% 0px -62%', threshold: 0 },
        );

        navigation.forEach(([id]) => {
            const section = document.getElementById(id);
            if (section) observer.observe(section);
        });

        return () => observer.disconnect();
    }, []);

    const closeMenu = () => setMenuOpen(false);

    return (
        <div className="portfolio-home">
            <header className="site-header">
                <nav className="site-nav" aria-label="Navigasi utama">
                    <motion.a className="site-brand" href="#beranda" onClick={closeMenu} aria-label={`${profile.name}, beranda`} whileHover={reduceMotion ? undefined : { y: -2 }} whileTap={reduceMotion ? undefined : { scale: 0.97 }}>
                        <span className="brand-monogram">RL</span>
                        <span className="brand-name">{profile.name}<small>{profile.title}</small></span>
                    </motion.a>

                    <motion.button
                        className="menu-toggle"
                        type="button"
                        aria-label={menuOpen ? 'Tutup navigasi' : 'Buka navigasi'}
                        aria-expanded={menuOpen}
                        onClick={() => setMenuOpen(!menuOpen)}
                        whileTap={reduceMotion ? undefined : { scale: 0.9, rotate: menuOpen ? -12 : 12 }}
                    >
                        {menuOpen ? <X size={20} /> : <Menu size={20} />}
                    </motion.button>

                    <div className={menuOpen ? 'site-links is-open' : 'site-links'}>
                        {navigation.map(([id, label]) => (
                            <motion.a
                                key={id}
                                href={`#${id}`}
                                className={activeSection === id ? 'active' : ''}
                                aria-current={activeSection === id ? 'location' : undefined}
                                onClick={closeMenu}
                                whileHover={reduceMotion ? undefined : { y: -2 }}
                                whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                            >
                                {label}
                            </motion.a>
                        ))}
                    </div>

                    <motion.a className="header-link" href="#proyek" onClick={closeMenu} whileHover={reduceMotion ? undefined : { y: -2 }} whileTap={reduceMotion ? undefined : { scale: 0.96 }}>
                        Jelajahi karya <ArrowUpRight size={16} />
                    </motion.a>
                </nav>
            </header>

            <main>
                <section className="home-hero" id="beranda">
                    <div className="hero-grid-pattern" aria-hidden="true" />
                    <div className="hero-inner">
                        <motion.div
                            className="hero-copy"
                            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.65 }}
                        >
                            <p className="hero-eyebrow"><span className="eyebrow-spark"><Sparkles size={14} /></span> PORTOFOLIO BIMBINGAN &amp; KONSELING</p>
                            <h1>Membuka ruang<br />untuk <span>bertumbuh.</span></h1>
                            <p className="hero-description">
                                Saya {profile.name}, {profile.role.toLowerCase()} yang percaya
                                setiap orang punya kekuatan untuk menemukan arahnya sendiri.
                            </p>
                            <div className="hero-actions">
                                <a className="primary-action" href="#keahlian">Jelajahi fokus saya <ArrowRight size={17} /></a>
                                <a className="secondary-action" href="#tentang"><span><ArrowDown size={16} /></span> Kenali lebih dekat</a>
                            </div>
                            <div className="hero-caption">
                                <span className="caption-line" />
                                <span>Empati · Tumbuh · Bermakna</span>
                            </div>
                        </motion.div>

                        <motion.div
                            className="hero-art"
                            initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 16 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.12 }}
                        >
                            <div className="art-glow" aria-hidden="true" />
                            <div className="art-orbit art-orbit-one" aria-hidden="true" />
                            <div className="art-orbit art-orbit-two" aria-hidden="true" />
                            <div className="art-index">01 <span>/</span> PORTOFOLIO</div>

                            <div className="profile-art-card">
                                <motion.img
                                    className="profile-photo"
                                    src="images/rahmatika-profile.jpeg"
                                    alt={profile.name}
                                    initial={reduceMotion ? false : { opacity: 0.5, scale: 1.06 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                                />
                                <div className="profile-art-top">
                                    <span className="availability-dot" />
                                    <span>RUANG UNTUK BERTUMBUH</span>
                                    <Sparkles size={15} />
                                </div>
                                <div className="profile-art-bottom">
                                    <div><span>LATAR PENDIDIKAN</span><strong>{profile.education}</strong></div>
                                    <ArrowUpRight size={19} />
                                </div>
                            </div>

                            <motion.div className="floating-note note-top" whileHover={reduceMotion ? undefined : { y: -5, scale: 1.03 }}>
                                <span className="note-icon"><Heart size={16} /></span>
                                <span><small>PENDEKATAN</small><strong>Berpusat pada individu</strong></span>
                            </motion.div>
                            <motion.div className="floating-note note-bottom" whileHover={reduceMotion ? undefined : { y: -5, scale: 1.03 }}>
                                <span className="note-number">04</span>
                                <span><small>AREA FOKUS</small><strong>Pribadi · Sosial · Belajar · Karier</strong></span>
                            </motion.div>
                            <span className="art-coordinate coordinate-one" aria-hidden="true">0.23 / 1.08</span>
                            <span className="art-coordinate coordinate-two" aria-hidden="true">PADANG, INDONESIA</span>
                        </motion.div>
                    </div>

                    <motion.a className="scroll-cue" href="#keahlian" whileHover={reduceMotion ? undefined : { y: 4 }} whileTap={reduceMotion ? undefined : { scale: 0.97 }}>
                        <span>GULIR UNTUK MENJELAJAH</span><ArrowDown size={15} />
                    </motion.a>
                </section>

                <section className="portfolio-section skills-section" id="keahlian" aria-labelledby="skills-heading">
                    <div className="section-shell">
                        <div className="skills-layout">
                            <div className="skills-lead">
                                <SectionIntro
                                    headingId="skills-heading"
                                    number="01"
                                    eyebrow="KOMPETENSI"
                                    title="Bekal untuk"
                                    accent="bertumbuh."
                                    description="Perpaduan empati, pemahaman, dan keterampilan untuk menemani proses perkembangan."
                                />
                                <Reveal className="soft-skill-panel" delay={0.12}>
                                    <span className="soft-skill-label">CARA SAYA BEKERJA</span>
                                    <div className="soft-skill-list">
                                        {softSkills.map((item, index) => <span key={item} style={{ '--skill-order': index }}>{item}</span>)}
                                    </div>
                                </Reveal>
                            </div>

                            <div className="skills-grid" aria-label="Daftar keahlian">
                                {skills.map((skill, index) => {
                                    const logo = skillLogos[index % skillLogos.length];

                                    return (
                                        <motion.article
                                            className={`skill-card skill-card-${index + 1}`}
                                            key={skill.title}
                                            initial={reduceMotion ? false : { opacity: 0, y: 28, rotateX: 7 }}
                                            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, rotateX: 0 }}
                                            whileHover={reduceMotion ? undefined : { y: -7, rotateX: -2, rotateY: 2 }}
                                            whileTap={reduceMotion ? undefined : { scale: 0.985 }}
                                            viewport={{ once: true, amount: 0.15 }}
                                            transition={{ duration: 0.6, delay: index * 0.09, ease: [0.22, 1, 0.36, 1] }}
                                        >
                                            <div className="skill-card-top">
                                                <span>0{index + 1} / FOKUS</span>
                                                <span className="skill-icon"><img src={`images/${logo.src}`} alt={logo.alt} /></span>
                                            </div>
                                            <h3>{skill.title}</h3>
                                            <p>{skill.description}</p>
                                            <ul>
                                                {skill.details.slice(0, 2).map((detail) => <li key={detail}>{detail}</li>)}
                                            </ul>
                                            <span className="skill-card-watermark" aria-hidden="true">0{index + 1}</span>
                                        </motion.article>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </section>

                <section className="portfolio-section projects-section" id="proyek" aria-labelledby="projects-heading">
                    <div className="section-shell">
                        <div className="section-heading-row">
                            <SectionIntro
                                headingId="projects-heading"
                                number="02"
                                eyebrow="PENGALAMAN & KARYA"
                                title="Jejak proses,"
                                accent="ruang makna."
                                description="Potongan pengalaman dan karya dalam perjalanan bimbingan dan konseling."
                            />
                            <Reveal className="project-index-note" delay={0.1}>
                                <span>PORTOFOLIO</span>
                                <strong>{String(projects.length).padStart(2, '0')}</strong>
                                <span>CATATAN KARYA</span>
                            </Reveal>
                        </div>

                        <div className="project-grid">
                            {projects.map((project, index) => {
                                const Icon = projectIcons[index % projectIcons.length];
                                const title = project.title.includes('[') ? projectTitles[index] : project.title;
                                const description = project.description.startsWith('[ISI')
                                    ? projectDescriptions[index]
                                    : project.description;
                                const year = project.year.startsWith('[') ? '' : project.year;

                                return (
                                    <motion.a
                                        className={`project-card project-card-${index + 1}`}
                                        key={project.id}
                                        href={project.file || undefined}
                                        target={project.file ? '_blank' : undefined}
                                        rel={project.file ? 'noopener noreferrer' : undefined}
                                        aria-label={project.file ? `Buka ${title}` : title}
                                        initial={reduceMotion ? false : { opacity: 0, y: 26, rotateY: index % 2 ? 5 : -5 }}
                                        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, rotateY: 0 }}
                                        whileHover={reduceMotion ? undefined : { y: -6, rotateX: -2 }}
                                        whileTap={reduceMotion ? undefined : { scale: 0.985 }}
                                        viewport={{ once: true, amount: 0.12 }}
                                        transition={{ duration: 0.62, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                                    >
                                        <div className={`project-visual project-visual-${index + 1}${project.thumbnail ? ' project-visual-with-image' : ''}`} aria-hidden="true">
                                            {project.thumbnail ? (
                                                <img className="project-visual-image" src={project.thumbnail} alt="" draggable="false" />
                                            ) : (
                                                <>
                                                    <span className="visual-orbit visual-orbit-one" />
                                                    <span className="visual-orbit visual-orbit-two" />
                                                    <span className="visual-tile visual-tile-back" />
                                                    <span className="visual-tile visual-tile-front"><Icon size={37} strokeWidth={1.2} /></span>
                                                </>
                                            )}
                                            <span className="visual-label">BK / 0{index + 1}</span>
                                        </div>
                                        <div className="project-card-content">
                                            <div className="project-card-meta"><span>{project.category}</span>{year && <span>{year}</span>}</div>
                                            <h3>{title}</h3>
                                            <p>{description}</p>
                                            <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                                            {project.file && <span className="project-open-link">Klik untuk melihat PDF <ArrowUpRight size={15} /></span>}
                                        </div>
                                    </motion.a>
                                );
                            })}
                        </div>
                        <div className="activity-gallery-section">
                            <div className="activity-gallery-intro">
                                <span>GALERI KEGIATAN</span>
                                <p>Potret pengalaman praktik dan pelatihan dalam perjalanan profesional.</p>
                            </div>
                            <div className="activity-gallery-grid">
                                {activityGalleries.map((album) => (
                                    <ActivityPhotoCarousel key={album.id} album={album} reduceMotion={reduceMotion} />
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                <section className="portfolio-section attachments-section" id="lampiran" aria-labelledby="attachments-heading">
                    <div className="section-shell">
                        <div className="attachments-layout">
                            <SectionIntro
                                headingId="attachments-heading"
                                number="03"
                                eyebrow="DOKUMEN PENDUKUNG"
                                title="Catatan yang"
                                accent="tersimpan."
                                description="Jelajahi sertifikat pelatihan dalam tampilan kartu bertumpuk, lalu buka dokumen PDF untuk melihat detailnya."
                                light
                            />

                            <CertificateCarousel certificates={certificates} reduceMotion={reduceMotion} />
                        </div>
                        <div className="other-attachments">
                            <p className="other-attachments-heading">Dokumen pendukung lainnya</p>
                            <div className="attachment-grid">
                                {otherAttachments.map((attachment, index) => (
                                    <motion.a
                                        className="attachment-card"
                                        key={attachment.id}
                                        href={attachment.file || undefined}
                                        target={attachment.file ? '_blank' : undefined}
                                        rel={attachment.file ? 'noopener noreferrer' : undefined}
                                        aria-label={attachment.file ? `Buka ${attachment.name}` : attachment.name}
                                        aria-disabled={!attachment.file}
                                        initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
                                        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                                        whileHover={reduceMotion ? undefined : { y: -4, scale: 1.01 }}
                                        whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                                        viewport={{ once: true, amount: 0.16 }}
                                        transition={{ duration: 0.55, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
                                    >
                                        <span className="attachment-icon"><FileText size={21} strokeWidth={1.6} /></span>
                                        <span className="attachment-info">
                                            <strong>{attachment.name}</strong>
                                            <small>{attachment.group} · PDF · {attachment.size}</small>
                                        </span>
                                        <span className="attachment-status">{attachment.file ? 'Klik untuk melihat' : 'Belum tersedia'}</span>
                                    </motion.a>
                                ))}
                            </div>
                        </div>
                        <Reveal className="attachment-note" delay={0.1}>
                            <span><Sparkles size={16} /></span>
                            <p>Dokumen privat sebaiknya disamarkan terlebih dahulu sebelum dipublikasikan.</p>
                        </Reveal>
                    </div>
                </section>

                <section className="portfolio-section about-section" id="tentang" aria-labelledby="about-heading">
                    <div className="section-shell">
                        <div className="about-composition">
                            <motion.div
                                className="about-photo-wrap"
                                initial={reduceMotion ? false : { opacity: 0, y: 24, rotateY: 8 }}
                                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, rotateY: 0 }}
                                whileHover={reduceMotion ? undefined : { y: -5, rotateY: -2 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                            >
                                <div className="about-photo-orbit" aria-hidden="true" />
                                <motion.img
                                    src="images/rahmatika-about-new.jpeg"
                                    alt={profile.name}
                                    initial={reduceMotion ? false : { scale: 1.08 }}
                                    whileInView={reduceMotion ? undefined : { scale: 1 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                                />
                                <span className="about-photo-caption">RL — BIMBINGAN &amp; KONSELING</span>
                                <span className="about-photo-index">04 / PROFIL</span>
                            </motion.div>

                            <div className="about-copy">
                                <SectionIntro
                                    headingId="about-heading"
                                    number="04"
                                    eyebrow="TENTANG SAYA"
                                    title="Mendengar dengan"
                                    accent="empati."
                                    description={`Saya ${profile.name}, ${profile.role.toLowerCase()} dengan latar pendidikan ${profile.education}. Saya percaya ruang yang aman, sikap empatik, dan proses yang terarah membantu seseorang mengenali potensinya.`}
                                />
                                <Reveal className="about-values" delay={0.12}>
                                    <span><Heart size={15} /> Empati</span>
                                    <span><Sparkles size={15} /> Bertumbuh</span>
                                    <span><Users size={15} /> Berpusat pada individu</span>
                                </Reveal>
                                <Reveal delay={0.2}>
                                    <div className="about-links">
                                        <a className="about-link" href="#keahlian">Lihat kompetensi saya <ArrowRight size={16} /></a>
                                        <a className="about-link about-email-link" href={`mailto:${profile.email}`} aria-label={`Hubungi ${profile.name} melalui email`}>
                                            <Mail size={16} />
                                            <span>Hubungi via email<small>{profile.email}</small></span>
                                            <ArrowUpRight size={16} />
                                        </a>
                                    </div>
                                </Reveal>
                            </div>
                            <div className="about-side-number" aria-hidden="true">RL<span>.</span></div>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="home-footer">
                <a className="footer-brand" href="#beranda">RL<span>.</span></a>
                <p>Membimbing dengan hati, tumbuh bersama.</p>
                <a className="footer-top-link" href="#beranda">Kembali ke atas <ArrowUpRight size={14} /></a>
            </footer>
        </div>
    );
}

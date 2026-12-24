"use client";
import { useRouter } from "next/navigation";
import "./services.scss";
import { useCallback, useEffect, useRef, useState } from "react";
import { CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import Image from "next/image";
import type { ReactNode } from "react";
import Link from "next/link";
import { homeFaqs } from "@/lib/home-faqs";
export default function Services() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [active, setActive] = useState(0);
  const router = useRouter();

  const autoScroll = useRef(
    AutoScroll({
      speed: 0.6, // lower = slower
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    }),
  );

  const [emblaRef] = useEmblaCarousel(
    {
      loop: true,
      dragFree: true,
      containScroll: false,
    },
    [autoScroll.current],
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("animate");
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const faqs = homeFaqs;

  const testimonials = [
    {
      name: "Entegris",
      image: "/assets/Clients/Entrgris.webp",
      role: "Semiconductor Materials & Contamination Control",
      text: "Global equipment and process integration with Critical Manufacturing MES across multi-site semiconductor manufacturing operations, enabling real-time visibility and standardized execution.",
    },
    {
      name: "Micron",
      image: "/assets/Clients/Micron.webp",
      role: "Memory & Semiconductor Manufacturing",
      text: "High-volume semiconductor MES execution, equipment automation, and shop-floor traceability built for demanding front-end and back-end fab operations.",
    },
    {
      name: "Wolfspeed",
      image: "/assets/Clients/Wolfspeed.webp",
      role: "Silicon Carbide & GaN Semiconductor",
      text: "Critical Manufacturing MES implementation and customization supporting advanced wafer fabrication, lot tracking, and connected fab operations.",
    },
    {
      name: "SK siltron",
      image: "/assets/Clients/SK-Siltron.webp",
      role: "Semiconductor Wafer Manufacturing",
      text: "Enterprise MES and SAP synchronization delivering real-time production data alignment and operational control across global manufacturing sites.",
    },
    {
      name: "Honeywell",
      image: "/assets/Clients/Honeywell.webp",
      role: "Industrial & Aerospace Manufacturing",
      text: "Scalable Critical Manufacturing MES workflows, quality enforcement, and enterprise system integration for complex discrete manufacturing environments.",
    },
    {
      name: "Alfa Laval",
      image: "/assets/Clients/ALRA-LAVAL.webp",
      role: "Industrial Equipment Manufacturing",
      text: "Connected shop-floor execution, material traceability, and global MES templatization supporting multi-plant manufacturing excellence.",
    },
    {
      name: "Mission Solar Energy",
      image: "/assets/Clients/Mission solar.webp",
      role: "Clean Energy & Solar Manufacturing",
      text: "Full Critical Manufacturing MES implementation and customization replacing legacy home-grown tracking with modern, automated production visibility.",
    },
    {
      name: "TDK",
      image: "/assets/Clients/TDK.webp",
      role: "Electronics & Sensor Manufacturing",
      text: "Critical Manufacturing MES upgrade and customization supporting high-precision sensor fabrication, Connect IoT telemetry, and continuous process optimization.",
    },
  ];

  const managedServices = [
    {
      title: "Application Support",
      headlinePrefix: "Enterprise-grade IT stability for",
      headlineHighlight: "Application Support",
      badge: "24/7 Operations",
      description:
        "Athena's global application experts deliver dedicated around-the-clock maintenance and support across mission-critical enterprise applications, ensuring continuous manufacturing uptime.",
      points: [
        "Athena's Global Application experts offer support for a wide range of Enterprise Applications.",
        "Supported platforms include Oracle R12 EBS, Agile PLM, and Critical Manufacturing MES.",
        "Flexible pricing structures are available, tailored to meet customer needs and budgets.",
      ],
      bgImage: "/assets/images/application-support-slider.webp",
      bgPosition: "left top",
    },
    {
      title: "Automation Testing",
      headlinePrefix: "Zero-defect releases powered by",
      headlineHighlight: "Automation Testing",
      badge: "Quality Assurance",
      description:
        "Our Automated Systems Testing Suite delivers rigorous script-based validation for manufacturing execution systems, accelerating release cycles while eliminating production disruption.",
      points: [
        "Our Automated Systems Testing Suite delivers rigorous script-based testing for production releases.",
        "Ensures a smooth, error free release process.",
        "Achieves faster, more cost-effective deployments.",
      ],
      bgImage: "/assets/images/automation-testing-slider.webp",
    },
    {
      title: "Defect & Ticket Tracking",
      headlinePrefix: "Closed-loop issue management with",
      headlineHighlight: "Defect Tracking",
      badge: "Continuous Improvement",
      description:
        "In manufacturing, effective issue tracking and remediation require a strong Root Cause Analysis (RCA) process. We implement CaPa-driven resolution to eliminate recurring operational setbacks.",
      points: [
        "In manufacturing, effective issue tracking and remediation require a strong Root Cause Analysis (RCA) process.",
        "Manufacturers that implement a closed-loop system for tracking issues through RCA, along with corrective and preventative actions, become industry leaders.",
        "We provide timely notifications at critical threshold levels, ensuring issues are addressed before they impact users or business operations.",
      ],
      bgImage: "/assets/images/defect-tracking-slider.webp",
    },
    {
      title: "Remote Monitoring",
      headlinePrefix: "Proactive 24/7 visibility & uptime with",
      headlineHighlight: "Remote Monitoring",
      badge: "Real-Time Observability",
      description:
        "Always-on telemetry and real-time health monitoring across applications, databases, networks, and server hardware, alerting engineers before issues reach the factory floor.",
      points: [
        "The quality of services depends on uptime and performance.",
        "Athena offers flexible solutions for remote monitoring and remediation across Applications, Databases, Networks, OS, and Server Hardware.",
        "We provide timely notifications at critical threshold levels, ensuring issues are addressed before they impact users or business operations.",
      ],
      bgImage: "/assets/images/remote-monitoring-slider.webp",
    },
    {
      title: "Staff Augmentation",
      headlinePrefix: "Scale domain engineering teams with",
      headlineHighlight: "Staff Augmentation",
      badge: "Specialized Talent",
      description:
        "On-demand MES, PLM, and software engineering talent to navigate peak workloads, migrations, and specialized implementations without lengthy recruitment delays.",
      points: [
        "Athena understands that during challenging times, temporary expertise is often preferred over permanent hires to manage peak workloads.",
        "Our Staff Augmentation Services cover a wide range of needs, including Enterprise Application Support, Software Development and Testing, and Infrastructure Support.",
        "We offer flexible pricing models based on Off-shore or Near-shore solutions to meet each customer’s specific requirements.",
      ],
      bgImage: "/assets/images/staff-augmentation-slider.webp",
    },
  ];

  const [managedSliderRef, managedSliderApi] = useEmblaCarousel({
    loop: true,
    duration: 35,
  });

  const onManagedSelect = useCallback(() => {
    if (!managedSliderApi) return;
    setActive(managedSliderApi.selectedScrollSnap());
  }, [managedSliderApi]);

  useEffect(() => {
    if (!managedSliderApi) return;
    managedSliderApi.on("select", onManagedSelect);
    return () => {
      managedSliderApi.off("select", onManagedSelect);
    };
  }, [managedSliderApi, onManagedSelect]);

  const handleManagedTabChange = (index: number) => {
    setActive(index);
    managedSliderApi?.scrollTo(index);
  };

  const scrollPrevManaged = () => managedSliderApi?.scrollPrev();
  const scrollNextManaged = () => managedSliderApi?.scrollNext();

  const [isSliderHovered, setIsSliderHovered] = useState(false);
  useEffect(() => {
    if (!managedSliderApi || isSliderHovered) return;
    const interval = setInterval(() => {
      managedSliderApi.scrollNext();
    }, 7000);
    return () => clearInterval(interval);
  }, [managedSliderApi, isSliderHovered]);


  return (
    <>
      <section className="managed-switch">
        <div className="container">
          <div className="managed-header">
            <h2 className="managed-title">Athena Managed Services</h2>
          </div>

          {/* Horizontal Tabs Bar (matching modern reference) */}
          <div className="managed-tabs-container">
            <div className="managed-tabs-nav" role="tablist">
              {managedServices.map((item, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  className={`managed-tab-item ${i === active ? "active" : ""}`}
                  onClick={() => handleManagedTabChange(i)}
                >
                  <span className="tab-label">{item.title}</span>
                  {i === active && <span className="tab-indicator" />}
                </button>
              ))}
            </div>
          </div>

          {/* Smooth Slider Viewport & Banner Card */}
          <div
            className="managed-slider-viewport"
            ref={managedSliderRef}
            onMouseEnter={() => setIsSliderHovered(true)}
            onMouseLeave={() => setIsSliderHovered(false)}
          >
            <div className="managed-slider-container">
              {managedServices.map((item, i) => (
                <div className="managed-slider-slide" key={i}>
                  <div className="managed-banner-card">
                    {/* Background Photography Image */}
                    <div className="managed-banner-media">
                      <Image
                        src={item.bgImage}
                        alt={item.title}
                        fill
                        sizes="(max-width: 1240px) 100vw, 1240px"
                        priority={i === 0}
                        className="managed-bg-image"
                        style={item.bgPosition ? { objectPosition: item.bgPosition } : undefined}
                        quality={85}
                      />
                      <div className="managed-banner-overlay" />
                    </div>

                    {/* Floating White Card on Left */}
                    <div className="managed-floating-card">
                      <span className="managed-service-badge">{item.badge}</span>
                      <h3 className="managed-card-title">
                        {item.headlinePrefix}{" "}
                        <span className="managed-card-highlight">{item.headlineHighlight}</span>
                      </h3>
                      <p className="managed-card-desc">{item.description}</p>

                      <ul className="managed-card-points">
                        {item.points.map((pt, idx) => (
                          <li key={idx}>
                            <CheckCircle2 className="point-icon" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Slider Navigation Arrows */}
                    <div className="managed-slider-controls">
                      <button
                        type="button"
                        onClick={scrollPrevManaged}
                        className="managed-control-btn"
                        aria-label="Previous service"
                      >
                        <ChevronLeft />
                      </button>
                      <button
                        type="button"
                        onClick={scrollNextManaged}
                        className="managed-control-btn"
                        aria-label="Next service"
                      >
                        <ChevronRight />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="why-us">
        <div className="container why-us-grid">
          <div className="why-us-content">
            <span className="why-us-label">WHY US</span>
            <h2>MES Implementation Expertise, Innovation, and Global Delivery</h2>
            <p>
              At Athena, we blend deep industry expertise with a commitment to
              excellence, offering a comprehensive range of services tailored to
              meet your unique needs. From our origins in Fremont, California,
              to our global presence today, our track record of innovation and
              client satisfaction underscores why we are a trusted partner in
              technology and manufacturing solutions.
            </p>
            <Link href="/about" className="why-us-btn">
              Review Athenatec manufacturing expertise
            </Link>
          </div>
        </div>
      </section>

      {/*
      <section className="testimonial-section">
        <h2 className="testimonial-title">Meet Our Happy Customers</h2>

        <div className="embla" ref={emblaRef}>
          <div className="embla__container">
            {testimonials.map((item, i) => (
              <div
                key={i}
                className="embla__slide"
                onClick={() => router.push("/about")}
              >
                <div className="testimonial-card">
                  <div className="relative flex h-16 w-44 items-center justify-center">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="176px"
                      className="object-contain"
                      quality={85}
                    />
                  </div>
                  <h3>{item.name}</h3>
                  <div className="role">{item.role}</div>
                  <p className="testimonial-text">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      */}

      <section className="cta-section">
        <div className="cta-container">
          <div className="cta-overlay" />

          <div className="cta-content">
            <h2>
              A New <br />
              Requirement?
            </h2>

            <p>
              Connect us for expert solutions in MES, PLM, ERP, and more. Reach
              out today. Our dedicated team is here to assist you!
            </p>

            <Link href="/contact" className="cta-button">
              Talk to an MES implementation consultant
            </Link>

            <span className="cta-subtext">
              We typically respond within 24 hours.
            </span>
          </div>
        </div>
      </section>

      <section className="why-us-faq">
        <div className="container">
          <div className="faq-layout">
            <div className="faq-intro">
              <h2 className="faq-title">FAQ</h2>
              <p className="faq-subtitle">
                Everything you need to know about Athena&apos;s MES, PLM, ERP, and
                managed manufacturing services.
              </p>

              <div className="faq-help-card">
                <p className="faq-help-title">Still have questions?</p>
                <p className="faq-help-text">
                  Speak directly with our MES &amp; Industry 4.0 engineering team.
                </p>
                <Link href="/contact" className="faq-help-link">
                  Contact our experts
                  <ChevronRight size={16} />
                </Link>
              </div>
            </div>

            <div className="faq-grid">
              {faqs.map((item, i) => {
                const isOpen = openIndex === i;

                return (
                  <div key={i} className={`faq-item ${isOpen ? "open" : ""}`}>
                    <button
                      type="button"
                      className="faq-question"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    >
                      <div className="faq-left">
                        <span className="faq-number">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="faq-text">{item.q}</span>
                      </div>

                      <span className="faq-arrow" aria-hidden>
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 22 22"
                          fill="none"
                        >
                          <path
                            d="M6 9l6 6 6-6"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </button>

                    {isOpen && <p className="faq-answer">{item.a}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
function TimelineStep({
  icon,
  title,
  items,
}: {
  icon: ReactNode;
  title: string;
  items: string[];
}) {
  return (
    <div className="timeline-step">
      <div className="timeline-node">{icon}</div>

      <div className="timeline-content">
        <h3>{title}</h3>
        <ul>
          {items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

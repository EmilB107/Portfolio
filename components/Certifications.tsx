import Image from "next/image";
import { ExternalLinkIcon } from "@/components/ui/Icons";

type Certification = {
  name: string;
  issuer: string;
  date: string;
  description: string;
  image: string;
  url: string;
  skills: string[];
};

const certifications: Certification[] = [
  {
    name: "AWS Cloud Quest: Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "Nov 2026",
    description:
      "Training badge demonstrating basic solution-building knowledge using AWS services and a fundamental understanding of AWS Cloud concepts, with hands-on experience across compute, networking, database, and security services.",
    image: "/assets/badges/aws-cloud-quest-cloud-practitioner.png",
    url: "https://www.credly.com/badges/9fb29bbf-f92e-47ac-ac70-891c2cb1dc28/public_url",
    skills: ["AWS", "Cloud Computing", "Cloud Foundations", "Cloud Platform"],
  },
  {
    name: "Networking Basics",
    issuer: "Cisco",
    date: "Nov 2025",
    description:
      "Covers network types, how devices send and receive data, network cabling, IP addressing, and transport and application layer operations — including building a home wireless network through Cisco Packet Tracer activities.",
    image: "/assets/badges/cisco-networking-basics.png",
    url: "https://www.credly.com/badges/3f9c5e16-672c-4492-bf30-96ab801fb6f0/public_url",
    skills: ["IPv4 Addressing", "Network Media", "Protocols & Standards", "Wireless Access", "Application Layer Services"],
  },
  {
    name: "Introduction to Cybersecurity",
    issuer: "Cisco",
    date: "Jun 2025",
    description:
      "Introductory knowledge of cybersecurity, including the global impact of cyber threats on industries, network vulnerabilities, threat detection and defense, and best practices for protecting privacy and data confidentiality.",
    image: "/assets/badges/cisco-intro-to-cybersecurity.png",
    url: "https://www.credly.com/badges/e5d5b45f-f26f-44fd-b198-b4009ea73f43/public_url",
    skills: ["Cybersecurity", "Threat Detection", "Network Vulnerabilities", "Privacy & Data Confidentiality", "Cyber Best Practices"],
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
      <div className="mb-6 lg:sr-only">
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">Certifications</h2>
      </div>
      <div className="flex flex-col gap-4">
        {certifications.map((cert) => (
          <div
            key={cert.url}
            className="group rounded-lg md:p-5 border border-transparent md:hover:bg-slate-800/50 md:hover:shadow-lg md:hover:border-slate-700 transition-all duration-300"
          >
            <div className="flex items-start gap-4">
              <Image
                src={cert.image}
                alt={`${cert.name} badge`}
                width={72}
                height={72}
                className="shrink-0 w-14 h-14 md:w-[72px] md:h-[72px] object-contain"
              />
              <div className="flex-1">
                <p className="text-slate-500 text-xs uppercase tracking-widest mb-2">{cert.date}</p>
                <h3 className="text-slate-200 font-medium mb-2">
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-teal-300 transition-colors duration-300 inline-flex items-center gap-1"
                  >
                    {cert.name}
                    <ExternalLinkIcon />
                  </a>
                </h3>
                <p className="text-teal-300 text-sm mb-2">{cert.issuer}</p>
                <p className="text-slate-400 text-sm leading-relaxed">{cert.description}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {cert.skills.map((tag) => (
                    <span
                      key={tag}
                      className="bg-teal-400/10 text-teal-300 text-xs rounded-full px-3 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

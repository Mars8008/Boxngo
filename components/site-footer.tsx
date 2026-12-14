import Image from "next/image";
import { areas, contact, licenses, menu, phone, services } from "@/lib/content";
import bird from "@/public/images/bird.png";
import name from "@/public/images/name.png";

const columns = [
  { title: "Services", links: services.map((service) => ({ label: service.title, href: "#services" })) },
  { title: "Company", links: menu.filter((item) => item.href !== "#services") },
  { title: "Service area", links: areas.map((area) => ({ label: area.name, href: "#area" })) },
];

const row = "flex min-h-9 items-center";
const title = "pb-2 text-sm font-semibold text-ink";

export function SiteFooter() {
  return (
    <footer className="bg-paper text-sm text-muted">
      <div className="wrap grid grid-cols-2 gap-x-7 gap-y-10 pt-14 pb-10 md:grid-cols-4 lg:grid-cols-5 lg:pt-18">
        <div className="col-span-full flex flex-col items-start gap-3.5 lg:col-span-1">
          <Image src={bird} alt="" sizes="92px" className="h-[4.6875rem] w-23" />
          <Image src={name} alt="Box&Go" sizes="121px" className="h-[1.875rem] w-[7.5625rem]" />
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <h2 className={title}>{column.title}</h2>
            <ul>
              {column.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className={`${row} hover:text-brand-dark`}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h2 className={title}>Contact</h2>
          <ul>
            <li>
              <a href={phone.href} className={`${row} hover:text-brand-dark`}>
                {phone.label}
              </a>
            </li>
            {contact.map((line) => (
              <li key={line} className={row}>
                {line}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap pb-9">
        <div className="flex flex-wrap gap-x-7 gap-y-2 border-t border-line pt-6">
          {licenses.map((license) => (
            <span key={license}>{license}</span>
          ))}
          <span>© 2026 Box&amp;Go Moving</span>
        </div>
      </div>
    </footer>
  );
}

// src/components/organisms/CompaniesMarquee/CompaniesMarquee.jsx
import React from "react";

export const CompaniesMarquee = () => {
  // Array of company logos. Place your image files inside: public/logos/
  const companiesTrack1 = [
    {
      id: 1,
      name: "BBVA",
      logoUrl:
        "https://1000marcas.net/wp-content/uploads/2019/12/BBVA-logo.png",
    },
    {
      id: 2,
      name: "Grupo Modelo",
      logoUrl:
        "https://d1yjjnpx0p53s8.cloudfront.net/styles/logo-original-577x577/s3/022014/grupo_modelo_2014_0.png?itok=GzyxSy8a",
      customClass: "scale-160",
    },
    {
      id: 3,
      name: "PWC",
      logoUrl:
        "https://e7.pngegg.com/pngimages/262/638/png-clipart-pricewaterhousecoopers-logo-ernst-young-audit-company-deloitte-logo-company-text.png",
      customClass: "scale-140",
    },
    {
      id: 4,
      name: "Totalplay",
      logoUrl:
        "https://www.vectorlogo.es/wp-content/uploads/2019/12/logo-vector-totalplay.jpg",
      customClass: "scale-140",
    },
  ];

  const companiesTrack2 = [
    {
      id: 1,
      name: "Autodesk",
      logoUrl:
        "https://upload.wikimedia.org/wikipedia/commons/4/41/Autodesk_Logo_2021.svg",
      customClass: "scale-150",
    },
    {
      id: 2,
      name: "Rockwell Automation",
      logoUrl:
        "https://upload.wikimedia.org/wikipedia/commons/a/a5/Rockwell_Automation_logo_%282019%29.svg",
    },
    {
      id: 3,
      name: "CapitalOne",
      logoUrl:
        "https://upload.wikimedia.org/wikipedia/commons/9/98/Capital_One_logo.svg",
    },
    {
      id: 4,
      name: "Mahou",
      logoUrl:
        "https://seekvectorlogo.net/wp-content/uploads/2018/12/mahou-vector-logo.png",
      customClass: "scale-140",
    },
  ];

  return (
    <section className="w-full py-24 bg-[#0d1117] overflow-hidden relative">
      {/* Ambient Living Glow Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-40 bg-brand/15 blur-3xl rounded-full pointer-events-none z-0 animate-ambient-glow"></div>
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-100 h-32 bg-cyan-500/10 blur-3xl rounded-full pointer-events-none z-0 animate-ambient-glow [animation-delay:2s]"></div>

      {/* SECTION HEADER WITH INFINITE TYPEWRITER */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-12 flex flex-col items-center md:items-start relative z-10">
        <div className="inline-block relative">
         <h2 className="text-base sm:text-lg md:text-3xl font-bold tracking-tight text-content-primary font-mono whitespace-nowrap overflow-hidden border-r-h-0.5 border-brand animate-typewriter-infinite">
  Building amazing products for
</h2>
        </div>
        <div className="w-16 h-0.5 bg-brand mt-3"></div>
      </div>

      {/* INFINITE MARQUEE CONTAINERS */}
      <div className="w-full flex flex-col gap-8 relative z-10">
        {/* Cinematic masks */}
        <div className="absolute inset-y-0 left-0 w-24 bg-linear-to-r from-slate-950/0 via-slate-950/40 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-24 bg-linear-to-l from-slate-950/0 via-slate-950/40 to-transparent z-10 pointer-events-none"></div>

        {/* TRACK 1 */}
        <div className="flex overflow-hidden select-none gap-8 w-full">
          <div className="flex gap-8 justify-around min-w-full shrink-0 animate-marquee-left">
            {companiesTrack1.map((company) => (
              <div
                key={company.id}
                className="flex items-center justify-center px-8 py-6 bg-surface/60 border border-transparent rounded-xl min-w-48 h-20 backdrop-blur-xs hover:border-brand hover:shadow-[0_0_12px_rgba(59,130,246,0.15)] hover:scale-102 transition-all duration-300 group cursor-pointer"
              >
                <img
                  src={company.logoUrl}
                  alt={`${company.name} Logo`}
                  /* Usamos un template string para concatenar las clases base con el ajuste individual */
                  className={`max-w-full max-h-10 object-contain invert transition-transform duration-300 ${company.customClass || ""}`}
                />
              </div>
            ))}
          </div>
          <div
            className="flex gap-8 justify-around min-w-full shrink-0 animate-marquee-left"
            aria-hidden="true"
          >
            {companiesTrack1.map((company) => (
              <div
                key={`dup1-${company.id}`}
                className="flex items-center justify-center px-8 py-6 bg-surface/60 border border-transparent rounded-xl min-w-48 h-20 backdrop-blur-xs hover:border-brand hover:shadow-[0_0_12px_rgba(59,130,246,0.15)] hover:scale-102 transition-all duration-300 group cursor-pointer"
              >
                <img
                  src={company.logoUrl}
                  alt={`${company.name} Logo`}
                  /* Usamos un template string para concatenar las clases base con el ajuste individual */
                  className={`max-w-full max-h-10 object-contain invert transition-transform duration-300 ${company.customClass || ""}`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* TRACK 2 */}
        <div className="flex overflow-hidden select-none gap-8 w-full">
          <div className="flex gap-8 justify-around min-w-full shrink-0 animate-marquee-right">
            {companiesTrack2.map((company) => (
              <div
                key={company.id}
                className="flex items-center justify-center px-8 py-6 bg-surface/60 border border-transparent rounded-xl min-w-48 h-20 backdrop-blur-xs hover:border-brand hover:shadow-[0_0_12px_rgba(59,130,246,0.15)] hover:scale-102 transition-all duration-300 group cursor-pointer"
              >
                <img
                  src={company.logoUrl}
                  alt={`${company.name} Logo`}
                  className="max-w-full max-h-10 object-contain invert transition-transform duration-300"
                />
              </div>
            ))}
          </div>
          <div
            className="flex gap-8 justify-around min-w-full shrink-0 animate-marquee-right"
            aria-hidden="true"
          >
            {companiesTrack2.map((company) => (
              <div
                key={`dup2-${company.id}`}
                className="flex items-center justify-center px-8 py-6 bg-surface/60 border border-transparent rounded-xl min-w-48 h-20 backdrop-blur-xs hover:border-brand hover:shadow-[0_0_12px_rgba(59,130,246,0.15)] hover:scale-102 transition-all duration-300 group cursor-pointer"
              >
                <img
                  src={company.logoUrl}
                  alt={`${company.name} Logo`}
                  className="max-w-full max-h-10 object-contain invert transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

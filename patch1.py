import pathlib

p = pathlib.Path('src/components/services-explorer.tsx')
s = p.read_text()
s = s.replace('import { services } from "@/lib/data";', 'import { services, team } from "@/lib/data";')
s = s.replace(
    '  const current = services.find((s) => s.slug === active) ?? services[0];',
    '  const current = services.find((s) => s.slug === active) ?? services[0];\n'
    '  const doctor = team.find((d) => d.id === current.doctorId) ?? team[0];\n'
    '  const caseShot = current.image.includes("/cases/") ? current.image : null;'
)

old = '''                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-navy-900/5">
                  <Image
                    src={current.image}
                    alt={t(current.imageCaption, lang)}
                    fill
                    sizes="(max-width: 1280px) 50vw, 55vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/45 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                    <span className="rounded-full bg-white/10 px-3 py-1 text-[10.5px] font-medium text-white/90 backdrop-blur-sm">
                      {t(servicesSection.categories[current.category], lang)}
                    </span>
                    <span className="text-[10.5px] text-white/70">{t(current.imageCaption, lang)}</span>
                  </div>
                </div>'''

new = '''                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-line bg-[radial-gradient(circle_at_40%_25%,#ffffff_0%,#f4ece0_62%,#ece1d0_100%)]">
                  <Image
                    src={doctor.image}
                    alt={t(doctor.name, lang)}
                    fill
                    sizes="(max-width: 1280px) 50vw, 55vw"
                    className="object-contain object-bottom p-2"
                  />
                  <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-4">
                    <span className="rounded-full border border-navy-900/10 bg-white/85 px-3 py-1 text-[10.5px] font-medium text-navy-900/70 backdrop-blur-sm">
                      {t(servicesSection.categories[current.category], lang)}
                    </span>
                    <span className="rounded-full bg-navy-900/85 px-2.5 py-1 text-[10px] font-medium text-white/90">
                      {t(doctor.name, lang)}
                    </span>
                  </div>
                  {caseShot && (
                    <div className="absolute bottom-4 start-4 w-[7.5rem]">
                      <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] border-2 border-white shadow-md">
                        <Image src={caseShot} alt={t(current.imageCaption, lang)} fill sizes="120px" className="object-cover" />
                      </div>
                      <div className="mt-1.5 rounded-[2px] bg-white/85 px-1.5 py-0.5 text-[9.5px] text-navy-900/60 backdrop-blur-sm">
                        {t(current.imageCaption, lang)}
                      </div>
                    </div>
                  )}
                </div>'''

s = s.replace(old, new)
p.write_text(s)

p2 = pathlib.Path('src/lib/site.ts')
s2 = p2.read_text()
s2 = s2.replace(
    'supervised: { ar: "Class B Autoclave", en: "Class B Autoclave" },',
    'supervised: { ar: "دورة Class B لكل جلسة", en: "A Class B cycle for every session" },',
)
p2.write_text(s2)
print('patched services panel + autoclave label')

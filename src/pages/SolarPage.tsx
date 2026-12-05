import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, Building2, Sun } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import solarPowerBuilding from "@/assets/solar-power-building.jpg";
import rooftopSolarBuilding from "@/assets/rooftop-solar-building.jpg";
import indiaCommercialSolar from "@/assets/india-commercial-evening-solar.jpg";

const buildingProjects = [{
  title: "City Center Mall",
  location: "Delhi NCR",
  description: "Rooftop solar covering daytime cooling and lighting loads of a commercial building.",
  image: rooftopSolarBuilding,
  imageAlt: "Solar panels installed across a commercial building rooftop",
  stats: [{ label: "Capacity", value: "1.2 MW" }, { label: "Annual output", value: "1.8M kWh/yr" }]
}, {
  title: "Green Residency",
  location: "Hyderabad, Telangana",
  description: "Rooftop solar across a residential community, with about 4 kW per home.",
  image: solarPowerBuilding,
  imageAlt: "Modern building designed with rooftop solar panels",
  stats: [{ label: "Capacity", value: "480 kW" }, { label: "Homes served", value: "120 homes" }]
}, {
  title: "Tech Campus Rooftop",
  location: "Jaipur, Rajasthan",
  description: "Solar power for a technology campus’s lighting, cooling and IT needs.",
  image: indiaCommercialSolar,
  imageAlt: "Commercial building with rooftop solar panels at sunset",
  stats: [{ label: "Capacity", value: "1.5 MW" }, { label: "Annual output", value: "2.3M kWh/yr" }]
}];

const SolarPage = () => (
  <div className="min-h-screen bg-background">
    <section className="prestige-hero relative flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={solarPowerBuilding}
          alt="Solar panels integrated into a modern commercial building"
          className="h-full w-full object-cover"
        />
        <div className="prestige-hero-overlay absolute inset-0" />
      </div>
      <div className="prestige-hero-content container relative z-10">
        <Badge className="prestige-hero-eyebrow">Solar Power Generation</Badge>
        <h1 className="prestige-hero-title">
          Solar for office and
          <span className="prestige-hero-highlight"> commercial buildings</span>
        </h1>
        <p className="prestige-hero-description">
          Make underused roof space work harder with clean power generated close to where businesses need it.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" className="prestige-hero-primary">
            <Link to="/contact">Discuss a Solar Project <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="prestige-hero-secondary">
            <a href="#office-building-projects">Explore Projects <ArrowDown className="ml-2 h-4 w-4" /></a>
          </Button>
        </div>
      </div>
    </section>

    <section className="bg-background py-20" aria-labelledby="solar-overview-title">
      <div className="container mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 lg:grid-cols-2 lg:gap-16">
        <img
          src={rooftopSolarBuilding}
          alt="Solar arrays on the roof of a commercial property"
          className="aspect-[4/3] w-full rounded-lg object-cover"
        />
        <div>
          <Badge variant="outline" className="mb-5 border-accent text-accent-foreground">OFFICE &amp; COMMERCIAL</Badge>
          <h2 id="solar-overview-title" className="mb-6 text-4xl font-bold text-foreground md:text-5xl">
            Solar on office and commercial buildings
          </h2>
          <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p>
              Offices, IT buildings, malls and residential communities have roof space that usually stays empty. We use it to generate solar power right next to where it is used.
            </p>
            <p>
              These buildings use most of their power during working hours, when solar generation peaks, so the power supplies lighting, cooling and IT directly. Surplus power is stored or supplied to the grid.
            </p>
          </div>
          <dl className="mt-8 divide-y divide-border border-y border-border">
            <div className="grid grid-cols-[7rem_1fr] gap-4 py-4 sm:grid-cols-[8rem_1fr]">
              <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Best for</dt>
              <dd className="text-sm text-foreground">Offices, IT parks, malls and residential communities</dd>
            </div>
            <div className="grid grid-cols-[7rem_1fr] gap-4 py-4 sm:grid-cols-[8rem_1fr]">
              <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Site needs</dt>
              <dd className="text-sm text-foreground">Usable roof area, owner approval and roof access</dd>
            </div>
            <div className="grid grid-cols-[7rem_1fr] gap-4 py-4 sm:grid-cols-[8rem_1fr]">
              <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Delivers</dt>
              <dd className="text-sm text-foreground">Clean power next to daytime demand</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <section id="office-building-projects" className="scroll-mt-24 bg-secondary/40 py-20" aria-labelledby="solar-projects-title">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">Commercial solar</p>
            <h2 id="solar-projects-title" className="text-4xl font-bold text-foreground">Office Building Projects</h2>
          </div>
          <p className="max-w-xl text-muted-foreground">Rooftop solar examples for retail, residential and technology properties.</p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {buildingProjects.map((project) => (
            <Card key={project.title} className="overflow-hidden border-border bg-card">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img src={project.image} alt={project.imageAlt} className="h-full w-full object-cover" />
                <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-background/95 px-3 py-1.5 text-xs font-semibold text-foreground">
                  <Sun className="h-3.5 w-3.5 text-accent-foreground" /> OFFICE BUILDING
                </div>
              </div>
              <CardHeader className="pb-3">
                <div className="mb-1 flex items-center gap-2 text-sm text-muted-foreground">
                  <Building2 className="h-4 w-4 text-primary" />
                  <span>{project.location}</span>
                </div>
                <CardTitle>{project.title}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <dl className="grid grid-cols-2 gap-4 border-t border-border pt-4">
                  {project.stats.map((stat) => (
                    <div key={stat.label}>
                      <dt className="text-xs uppercase tracking-wide text-muted-foreground">{stat.label}</dt>
                      <dd className="mt-1 text-sm font-semibold text-foreground">{stat.value}</dd>
                    </div>
                  ))}
                </dl>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default SolarPage;
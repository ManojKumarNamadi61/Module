import bheemavaramFarmHouseImg from '../assets/images/proj_bheemavaram_farmhouse_1796113133400.webp';

export type ProjectCategory =
  | 'Religious & Spiritual'
  | 'Residential'
  | 'Educational'
  | 'Institutional'
  | 'Sports & Recreation';

export type ElevationArchetype =
  | 'arch-gate'
  | 'gaushala'
  | 'gokula'
  | 'srihari'
  | 'mgu'
  | 'isro'
  | 'farmhouse'
  | 'stadium'
  | 'yadadri'
  | 'bheemavaram';

export type ProjectGalleryItem =
  | {
      kind: 'image';
      src: string;
      alt: string;
      caption: string;
      cropClass?: string;
    }
  | {
      kind: 'plate';
      archetype: ElevationArchetype;
      plateCode: string;
      studyLabel: string;
      caption: string;
    };

export type Project = {
  number: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  coverImage?: string;
  coverAlt: string;
  archetype: ElevationArchetype;
  overview: string;
  designIntent: string;
  designApproach: string;
  facts: {
    projectType: string;
    location: string;
    scope: string;
    status: string;
  };
  gallery: ProjectGalleryItem[];
};

export const projects: Project[] = [
  {
    number: '01',
    slug: 'hare-krishna-movement-arch-gate',
    title: 'Hare Krishna Movement – Entrance & Exit Arch Gate',
    category: 'Religious & Spiritual',
    coverImage: '/assets/optimized/Ornate_Hare_Krishna_Gateway_at_Sunset-4_544740ae.webp',
    coverAlt: 'Hare Krishna Movement symmetrical entrance arch gate with golden relief ornamentation and landscaped driveway at sunset',
    archetype: 'arch-gate',
    overview:
      'A ceremonial threshold designed to mark arrival and departure for the Hare Krishna Movement campus with axial clarity, carved golden ornamentation, and enduring civic presence.',
    designIntent:
      'Conceived as a clear spatial transition between public approach roads and the quiet sanctity of the interior grounds, pairing symmetrical sculpted columns with warm architectural lighting.',
    designApproach:
      'The gateway composition balances symmetrical carved pilasters, lotus-inspired relief medallions, and disciplined structural spans for smooth pedestrian and vehicular passage.',
    facts: {
      projectType: 'Religious & Spiritual Threshold',
      location: 'Not supplied',
      scope: 'Architectural Design',
      status: 'Archive entry',
    },
    gallery: [
      {
        kind: 'image',
        src: '/assets/optimized/Grand_Golden_Hare_Krishna_Temple_Entrance-4_d7a63fee.webp',
        alt: 'Axial view through the Hare Krishna Movement entrance gateway toward successive ceremonial arches along the tree-lined avenue',
        caption: 'Axial sequence of entrance and exit ceremonial arches along the approach avenue',
      },
      {
        kind: 'image',
        src: '/assets/optimized/Ornate_Golden_Estate_Gate_at_Dusk-3_0c629a6d.webp',
        alt: 'Sculpted perimeter wall with arched flute medallion illuminated at dusk leading to the main arch gate',
        caption: 'Sculpted perimeter wall medallion and warm architectural uplighting at dusk',
      },
      {
        kind: 'image',
        src: '/assets/optimized/Ornate_Hindu_Garden_Entrance_at_Sunset-2_870e080c.webp',
        alt: 'Three-quarter sunset view of the ornate carved columns and gilded crown detailing on the gateway span',
        caption: 'Carved pilaster geometry, gilded medallions, and soffit illumination at sunset',
      },
      {
        kind: 'image',
        src: '/assets/optimized/Ornate_Golden_Garden_Gateway_at_Dusk-1_0835d732.webp',
        alt: 'Evening arrival view of the illuminated golden arch gateway across the paved approach road',
        caption: 'Twilight arrival threshold framed by landscaped borders and low-glare bollard lighting',
      },
      {
        kind: 'image',
        src: '/assets/optimized/Ornate_Hare_Krishna_Gateway_at_Sunset-4_544740ae.webp',
        alt: 'Full frontal symmetrical elevation of the Hare Krishna Movement entrance and exit arch gate at sunset',
        caption: 'Symmetrical principal elevation and ceremonial roadway alignment at sunset',
      },
    ],
  },
  {
    number: '02',
    slug: 'gaushala',
    title: 'Gaushala',
    category: 'Religious & Spiritual',
    coverImage: '/assets/optimized/Golden-Hour_Gaushala_Temple_Pavilion-4_5ef4b1a6.webp',
    coverAlt: 'Gaushala carved sandstone temple pavilion illuminated by brass lanterns alongside landscaped circular plinth and pastoral grounds at golden hour',
    archetype: 'gaushala',
    overview:
      'A serene pastoral and spiritual sanctuary anchored by a carved sandstone mandapam pavilion, circular circumambulation court, and shaded cow shelters within landscaped temple grounds.',
    designIntent:
      'Unites traditional carved stone temple craft with generous open-air shelter, gentle dusk lighting, and clear radial circulation suited to daily caretaking and contemplative visitor movement.',
    designApproach:
      'A raised stone plinth, sculpted colonnade bays, and twin shikhara crowns anchor the circular garden court while keeping surrounding grazing meadows and tiled shelter bays calm and legible.',
    facts: {
      projectType: 'Pastoral & Spiritual Sanctuary',
      location: 'Not supplied',
      scope: 'Architectural Planning & Design',
      status: 'Archive entry',
    },
    gallery: [
      {
        kind: 'image',
        src: '/assets/optimized/Sunset_Temple_Pavilion_and_Cows-1_aaa0842b.webp',
        alt: 'Elevated sunset view of the Gaushala circular stone court, carved mandapam pavilion, and cows resting along landscaped garden borders',
        caption: 'Elevated view of the circular stone court, carved mandapam pavilion, and landscaped sanctuary perimeter',
      },
      {
        kind: 'image',
        src: '/assets/optimized/Golden-Hour_Temple_Garden_with_Cows-2_26d08b23.webp',
        alt: 'Golden-hour perspective of the carved stone pavilion pillars and cows peacefully grazing beside the stepped plinth',
        caption: 'Carved stone colonnade, warm hanging lanterns, and pastoral garden edge at golden hour',
      },
      {
        kind: 'image',
        src: '/assets/optimized/Golden-Hour_Temple_Garden_Pavilion-3_8dca2e3d.webp',
        alt: 'Twilight view of the illuminated Gaushala stone pavilion showing stepped marble plinth and sculpted roof eaves',
        caption: 'Twilight illumination beneath the stone ceiling and stepped circumambulation plinth',
      },
      {
        kind: 'image',
        src: '/assets/optimized/Golden_Pavilion_at_Dusk-4_93bc8d54.webp',
        alt: 'Dusk architectural perspective of the carved stone mandapam casting warm light across the circular stone paving',
        caption: 'Warm architectural lighting and low-glare garden bollards across the stone court at dusk',
      },
      {
        kind: 'image',
        src: '/assets/optimized/Golden-Hour_Gaushala_Temple_Pavilion-4_5ef4b1a6.webp',
        alt: 'Gaushala carved sandstone pavilion with brass chandeliers, grazing cows, and tiled shelter pavilion in the background',
        caption: 'Principal pavilion elevation framing the surrounding pastoral grounds and tiled shelter bays',
      },
    ],
  },
  {
    number: '03',
    slug: 'hare-krishna-gokula-kshetram',
    title: 'Hare Krishna Gokula Kshetram',
    category: 'Religious & Spiritual',
    coverImage: '/assets/optimized/Golden_Twilight_Temple_Gardens-4_92829fa3.webp',
    coverAlt: 'Hare Krishna Gokula Kshetram illuminated ivory-white carved stone temple with grand ceremonial staircase, twin gopuram towers, fountains, and formal gardens at twilight',
    archetype: 'gokula',
    overview:
      'A monumental spiritual and cultural temple complex composed in carved ivory-white stone, rising above a grand ceremonial staircase, pillared cloister plinth, and symmetrical parterre gardens.',
    designIntent:
      'Orchestrates a calm axial progression from formal landscaped forecourts and tiered fountains up the sculpted lion-flanked steps into the elevated pillared sanctum court.',
    designApproach:
      'Classical South Indian stone carving, rhythmic colonnade bays, and twin tiered gopuram silhouettes are unified across an expansive plinth framed by geometric stone paving and warm dusk lighting.',
    facts: {
      projectType: 'Spiritual & Cultural Complex',
      location: 'Not supplied',
      scope: 'Architectural Design',
      status: 'Archive entry',
    },
    gallery: [
      {
        kind: 'image',
        src: '/assets/optimized/Aerial_View_of_Ornate_White_Temple_Complex-1_07b8b06f.webp',
        alt: 'Aerial overview of Hare Krishna Gokula Kshetram showing the carved white-stone temple precinct, grand staircase, geometric forecourt plaza, and formal gardens',
        caption: 'Aerial composition of the carved white-stone temple complex, axial staircase, and geometric forecourt plaza',
      },
      {
        kind: 'image',
        src: '/assets/optimized/Grand_Ivory_Temple_in_Bloom-2_2cee3eea.webp',
        alt: 'Daylight frontal view of the ceremonial entrance staircase, sculpted lion balustrades, towering central gopuram, and foreground garden water basin',
        caption: 'Ceremonial staircase, sculpted balustrades, and central gopuram rising above the garden basin',
      },
      {
        kind: 'image',
        src: '/assets/optimized/Golden-Hour_Hindu_Temple_Garden-3_71070b58.webp',
        alt: 'Golden-hour three-quarter perspective of the carved stone colonnade bays, tiered courtyard fountain, and flowering temple gardens',
        caption: 'Golden-hour perspective across the tiered stone fountain and carved colonnade bays',
      },
      {
        kind: 'image',
        src: '/assets/optimized/Grand_White_Stone_Temple_Garden-4_ded16dfa.webp',
        alt: 'Wide architectural elevation of Hare Krishna Gokula Kshetram framed by trimmed parterre hedges and central stone fountain',
        caption: 'Formal parterre gardens and axial stone elevation of the elevated temple precinct',
      },
      {
        kind: 'image',
        src: '/assets/optimized/Ornate_White_Stone_Hindu_Temple-2_46a280bc.webp',
        alt: 'Late-afternoon diagonal perspective highlighting the pillared cloister, grand stone steps, and multi-tiered gopuram towers',
        caption: 'Late-afternoon light across the grand staircase, pillared cloister, and sculpted gopuram crowns',
      },
      {
        kind: 'image',
        src: '/assets/optimized/Golden_Twilight_Temple_Gardens-4_92829fa3.webp',
        alt: 'Symmetrical twilight elevation of Hare Krishna Gokula Kshetram with warm uplighting across the stone facade, staircase, and illuminated garden fountains',
        caption: 'Symmetrical twilight elevation with warm architectural uplighting and illuminated forecourt fountains',
      },
    ],
  },
  {
    number: '04',
    slug: 'srihari-raju-farm-house',
    title: 'Srihari Raju Farm House',
    category: 'Residential',
    coverImage: '/assets/optimized/Golden-Hour_Villa_Farmhouse_Exterior_d43b6371.webp',
    coverAlt: 'Srihari Raju Farm House symmetrical terracotta-tiled elevation with stone entrance portico, jaali screens, twin pitched wings, and expansive front lawn at golden hour',
    archetype: 'srihari',
    overview:
      'A serene courtyard farmhouse rooted in regional vernacular craft, uniting sloped Mangalore-tile roofs, intricate terracotta jaali screens, colonnaded verandahs, and a central open-to-sky garden atrium.',
    designIntent:
      'Organizes private family living and hospitality wings around a sunlit central lawn courtyard, filtering tropical daylight through deep timber-raftered eaves and carved brick latticework.',
    designApproach:
      'Symmetrical pitched pavilions, natural stone plinths, and hand-detailed terracotta tiling establish a warm estate presence while encouraging natural cross-ventilation and effortless indoor-outdoor living.',
    facts: {
      projectType: 'Private Residential Retreat',
      location: 'Not supplied',
      scope: 'Architecture & Interiors',
      status: 'Archive entry',
    },
    gallery: [
      {
        kind: 'image',
        src: '/assets/optimized/Sri_Hariraju_Farm_House_in_Golden_Light_dbfee1c2.webp',
        alt: 'Elevated aerial view of Srihari Raju Farm House revealing interconnected pitched terracotta roofs, courtyard terraces, arrival gazebo, and surrounding trees',
        caption: 'Elevated view of the courtyard massing, tiered terracotta roofs, and orchard perimeter',
      },
      {
        kind: 'image',
        src: '/assets/optimized/Golden_Courtyard_Atrium_with_Lotus_Bowl_34ff0f05.webp',
        alt: 'Central courtyard atrium framed by timber-raftered eaves, stone colonnades, sunken green lawn, brass lotus bowl, and open living pavilion',
        caption: 'Central open-to-sky courtyard atrium, timber-raftered verandahs, and living lounge axis',
      },
      {
        kind: 'image',
        src: '/assets/optimized/Sunlit_Terracotta_Courtyard_Retreat_7a2207c8.webp',
        alt: 'Three-quarter sunlit courtyard view showing two-storey brick and carved jaali facade, outdoor dining terrace, colonnaded gallery, and flowering frangipani tree',
        caption: 'Terracotta jaali facade, shaded dining verandah, and sunlit courtyard lawn',
      },
      {
        kind: 'image',
        src: '/assets/optimized/Terracotta_Pavilion_with_Lush_Tropical_Gardens_3c8cff2b.webp',
        alt: 'Arrival pavilion with tiered terracotta tile roof, warm ring pendant chandelier, carved timber balustrade, porte-cochere, and tropical flowering border',
        caption: 'Arrival pavilion, tiered terracotta eaves, and landscaped tropical forecourt',
      },
      {
        kind: 'image',
        src: '/assets/optimized/Golden-Hour_Villa_Farmhouse_Exterior_d43b6371.webp',
        alt: 'Full frontal golden-hour elevation of Srihari Raju Farm House across the manicured front lawn with illuminated entrance portico and twin gabled side wings',
        caption: 'Symmetrical principal elevation and expansive estate lawn illuminated at golden hour',
      },
    ],
  },
  {
    number: '05',
    slug: 'mgu-engineering-colleges',
    title: 'MGU Engineering Colleges',
    category: 'Educational',
    coverImage: '/assets/optimized/Modern_Engineering_College_Campus_02bcb9f7.webp',
    coverAlt: 'MGU Engineering College campus entrance with curved white colonnade portico, angled perforated terracotta brick wall, sandstone academic wings, and manicured front lawn',
    archetype: 'mgu',
    overview:
      'A contemporary higher-education campus anchored by a circular central rotunda, sweeping colonnaded entrance portico, sculpted perforated terracotta feature wall, and warm sandstone-and-brick academic wings.',
    designIntent:
      'Creates an inviting civic arrival around a landscaped central oval while organizing lecture blocks, administrative wings, and pedestrian avenues for intuitive student movement and climatic shade.',
    designApproach:
      'Warm sandstone cladding, exposed brickwork, deep vertical shading fins, and perforated jaali screens temper harsh daylight while unifying the circular foyer and orthogonal academic blocks across the campus masterplan.',
    facts: {
      projectType: 'Higher Education Campus',
      location: 'Not supplied',
      scope: 'Architectural Design',
      status: 'Archive entry',
    },
    gallery: [
      {
        kind: 'image',
        src: '/assets/optimized/Golden_Aerial_View_of_MGU_Engineering_College_818cf95f.webp',
        alt: 'Golden-hour aerial overview of MGU Engineering College showing the circular rotunda block, arrival lawn oval, surrounding academic wings, and athletic stadium track',
        caption: 'Golden-hour aerial masterplan of the circular central block, landscaped arrival oval, and athletic grounds',
      },
      {
        kind: 'image',
        src: '/assets/optimized/Modern_MGU_Engineering_College_Campus_89866781.webp',
        alt: 'Street-level morning perspective of MGU Engineering College showing students approaching the double-height glazed portico and perforated terracotta screen wall',
        caption: 'Double-height colonnaded entry portico, perforated terracotta screen, and pedestrian boulevard',
      },
      {
        kind: 'image',
        src: '/assets/optimized/Modern_Academic_Building_Campus_a950f35c.webp',
        alt: 'Brick and sandstone academic wing featuring a recessed brick entrance portal, charcoal parapet band, rhythmic vertical fins, and tree-lined campus walkway',
        caption: 'Academic department wing pairing exposed brick portals with rhythmic vertical shading fins',
      },
      {
        kind: 'image',
        src: '/assets/optimized/Modern_Engineering_College_Campus_02bcb9f7.webp',
        alt: 'Wide golden-hour elevation of MGU Engineering College across the manicured lawn showcasing the curved portico canopy and angled terracotta feature wall',
        caption: 'Principal elevation framed across the manicured campus lawn in warm late-afternoon light',
      },
    ],
  },
  {
    number: '06',
    slug: 'isro',
    title: 'ISRO',
    category: 'Institutional',
    coverImage: '/assets/optimized/Sunset_at_the_ISRO_Observatory_591ea826.webp',
    coverAlt: 'ISRO Observatory canted terracotta-brown architectural pavilion with sculpted white entry portal, vertical glazed slits, and warm uplighting at sunset',
    archetype: 'isro',
    overview:
      'An institutional campus ensemble for ISRO uniting a sculptural angled observatory pavilion, a bold cantilevered NRSC entrance gateway, and technically disciplined research facilities set within landscaped grounds.',
    designIntent:
      'Expresses scientific forward momentum through sharp angular geometries, clean structural spans, and an unmistakable civic palette of burnt terracotta, slate charcoal, and crisp architectural concrete.',
    designApproach:
      'Canted facade profiles, rhythmic structural fins, recessed glazed openings, and sculpted concrete entry portals coordinate environmental shading with durable institutional clarity across every campus threshold.',
    facts: {
      projectType: 'Institutional Research Facility',
      location: 'Not supplied',
      scope: 'Architectural & Technical Coordination',
      status: 'Archive entry',
    },
    gallery: [
      {
        kind: 'image',
        src: '/assets/optimized/ISRO_NRSC_Campus_Gateway_f80b085d.webp',
        alt: 'ISRO National Remote Sensing Centre sculptural entrance gateway with angled charcoal spire pylon and cantilevered terracotta beam spanning the tree-lined approach',
        caption: 'Sculptural ISRO NRSC campus gateway uniting an angled charcoal pylon and cantilevered terracotta span',
      },
      {
        kind: 'image',
        src: '/assets/optimized/Modern_Campus_Building_Entrance_9ce16d2c.webp',
        alt: 'ISRO institutional campus facility featuring angled terracotta structural ribs, charcoal fascia band, white stepped cornice, and trapezoidal concrete entrance portal',
        caption: 'Institutional research block articulated with angled terracotta fins and a sculpted concrete entrance portal',
      },
      {
        kind: 'image',
        src: '/assets/optimized/Sunset_at_the_ISRO_Observatory_591ea826.webp',
        alt: 'Sunset perspective of the canted terracotta-brown ISRO Observatory pavilion with tall vertical windows, stone light fin, horizontal louvers, and illuminated white entrance frame',
        caption: 'ISRO Observatory pavilion showcasing its canted silhouette, vertical glazing, and warm twilight illumination',
      },
    ],
  },
  {
    number: '07',
    slug: 'farm-house',
    title: 'Farm House',
    category: 'Residential',
    coverImage: '/assets/optimized/Golden_Hour_Modern_Villa_Retreat_51cff36b.webp',
    coverAlt: 'Modern exposed-brick and white cantilevered-concrete farmhouse with deep shaded outdoor living verandah, illuminated steps, rooftop planters, and lawn at dusk',
    archetype: 'farmhouse',
    overview:
      'A contemporary brick-and-concrete farmhouse composed around crisp horizontal white fascia bands, exposed red-brick masonry, planted roof terraces, and an expansive shaded outdoor living verandah.',
    designIntent:
      'Blurs indoor living rooms and landscaped gardens through floor-to-ceiling glazing, illuminated stepping-stone courts, and a generous colonnaded deck tailored for evening gatherings.',
    designApproach:
      'Interlocking white concrete frames and warm exposed brickwork organize public lounges and private upper suites around planted terraces that cool the building envelope and frame surrounding woodland views.',
    facts: {
      projectType: 'Contemporary Courtyard Residence',
      location: 'Not supplied',
      scope: 'Architectural Design',
      status: 'Archive entry',
    },
    gallery: [
      {
        kind: 'image',
        src: '/assets/optimized/Modern_Farmhouse_at_Sunset_6981e8fc.webp',
        alt: 'Elevated golden-hour aerial view of the modern exposed-brick and white-concrete farmhouse showing planted roof terraces, paved arrival forecourt, and landscaped perimeter',
        caption: 'Elevated aerial view of the interlocking brick-and-concrete volumes and planted roof terraces',
      },
      {
        kind: 'image',
        src: '/assets/optimized/Sunset_Luxury_Villa_Courtyard_ee2b3a92.webp',
        alt: 'Symmetrical dusk arrival elevation across the stone forecourt and lawn stepping stones looking straight through the glazed central living pavilion',
        caption: 'Symmetrical arrival forecourt, stepping-stone lawn edge, and transparent central living pavilion',
      },
      {
        kind: 'image',
        src: '/assets/optimized/Golden_Hour_Modern_Villa_Retreat_51cff36b.webp',
        alt: 'Corner twilight perspective highlighting the cantilevered verandah roof with rooftop greenery, exposed brick piers, timber soffit, and illuminated steps',
        caption: 'Cantilevered verandah deck, exposed brick piers, and warm dusk lighting across the garden lawn',
      },
    ],
  },
  {
    number: '08',
    slug: 'gym-indoor-stadium',
    title: 'Gym & Indoor Stadium',
    category: 'Sports & Recreation',
    coverImage: '/assets/optimized/Twilight_Glow_Modern_Gym_Exterior_3fe4e745.webp',
    coverAlt: 'Minimalist architectural concrete gym and indoor stadium illuminated at twilight with double-height black-framed glazing, recessed backlit vertical louvers, and landscaped approach',
    archetype: 'stadium',
    overview:
      'A crisp monolithic architectural concrete sports and fitness pavilion articulated with double-height black-framed glazing, recessed backlit vertical louvers, and a shaded upper-level pergola deck.',
    designIntent:
      'Creates a calm, disciplined training environment immersed in surrounding parkland, pairing glare-free perimeter daylighting by day with warm linear architectural glow at twilight.',
    designApproach:
      'Smooth cast-concrete facade panels, a vertical matte-black entry datum, and rhythmic metal shading louvers balance acoustic containment, natural ventilation, and transparent views across the grounds.',
    facts: {
      projectType: 'Sports & Recreation Complex',
      location: 'Not supplied',
      scope: 'Architecture & Engineering Coordination',
      status: 'Archive entry',
    },
    gallery: [
      {
        kind: 'image',
        src: '/assets/optimized/Modern_Gym_with_Lush_Landscaping_5fefe0e6.webp',
        alt: 'Three-quarter perspective of the concrete gym and indoor stadium showcasing the shaded upper pergola terrace, backlit ground-floor louver bays, and lush green lawn',
        caption: 'Upper shaded pergola terrace, rhythmic backlit louver bays, and monolithic concrete envelope',
      },
      {
        kind: 'image',
        src: '/assets/optimized/Modern_Concrete_Gym_with_Warm_Lighting_ba4399c0.webp',
        alt: 'Frontal elevation of the concrete gym facade highlighting panel joints, matte black entrance stripe, recessed backlit vertical louver array, and ground-level glazing',
        caption: 'Disciplined frontal elevation featuring cast-concrete panels and recessed backlit vertical louvers',
      },
      {
        kind: 'image',
        src: '/assets/optimized/Modern_Minimalist_Gym_Exterior_e29fc70a.webp',
        alt: 'Overcast daylight corner perspective emphasizing the double-height corner curtain wall, crisp black aluminum mullions, concrete massing, and landscaped garden edge',
        caption: 'Daylight perspective of the double-height glazed corner volume and minimalist concrete geometry',
      },
      {
        kind: 'image',
        src: '/assets/optimized/Twilight_Glow_Modern_Gym_Exterior_3fe4e745.webp',
        alt: 'Twilight three-quarter view of the illuminated gym and indoor stadium casting warm interior light across the paved forecourt and landscaped planter borders',
        caption: 'Warm twilight illumination across the double-height training volume, louver screen, and entry plaza',
      },
    ],
  },
  {
    number: '09',
    slug: 'yadadri-temple',
    title: 'Yadadri Temple',
    category: 'Religious & Spiritual',
    coverImage: '/assets/optimized/Yadadri_Temple_at_Dusk-4_dfb7dd46.webp',
    coverAlt: 'Yadadri Temple carved black-granite colonnaded prakaram, yali plinth sculptures, and illuminated multi-tiered gopurams at dusk',
    archetype: 'yadadri',
    overview:
      'A monumental hilltop temple precinct crafted entirely in carved black granite, uniting traditional Dravidian gopurams, richly sculpted yali-pillared mandapams, and expansive stone circumambulation terraces.',
    designIntent:
      'Honors timeless South Indian stone temple craftsmanship while orchestrating clear ceremonial arrival roads, shaded colonnaded galleries, and serene sunset vistas across the surrounding plains.',
    designApproach:
      'Hand-carved monolithic granite pillars, sweeping curved stone eaves, sculpted bas-relief perimeter walls, and warm low-glare architectural lighting reveal the intricate relief work across every tier at dusk.',
    facts: {
      projectType: 'Sacred Temple Architecture',
      location: 'Not supplied',
      scope: 'Architectural Design',
      status: 'Archive entry',
    },
    gallery: [
      {
        kind: 'image',
        src: '/assets/optimized/Yadadri_Temple_at_Golden_Dusk-3_ad5ed4a1.webp',
        alt: 'Hilltop golden-hour panorama of Yadadri Temple showing the carved granite mandapam, stone terrace balustrade overlooking the valley, and three towering gopurams',
        caption: 'Hilltop temple terrace overlooking the valley with carved granite mandapam and triad of gopuram towers',
      },
      {
        kind: 'image',
        src: '/assets/optimized/Yadadri_Temple_at_Golden_Dusk-1_d5dad17e.webp',
        alt: 'Perspective along the carved yali-pillar granite colonnade beneath the sweeping curved stone eave with the illuminated rajagopuram rising in the background',
        caption: 'Rhythmic yali-carved granite colonnade, sweeping stone eave, and gilded gopuram silhouette at dusk',
      },
      {
        kind: 'image',
        src: '/assets/optimized/Yadadri_Temple_at_Dusk-2_a5768bff.webp',
        alt: 'Curving approach roadway beside terraced gardens and sculpted elephant bas-relief granite walls leading into the grand arched temple gateway',
        caption: 'Processional approach road, bas-relief granite fortification wall, and ceremonial arched entrance gateway',
      },
      {
        kind: 'image',
        src: '/assets/optimized/Yadadri_Temple_at_Dusk-4_dfb7dd46.webp',
        alt: 'Twilight corner view of the illuminated carved granite prakaram lined with stone yali guardian sculptures beneath multi-tiered gopurams',
        caption: 'Warm twilight uplighting across the carved granite colonnade, yali plinth sequence, and gopuram crowns',
      },
    ],
  },
  {
    number: '10',
    slug: 'bheemavaram-farm-house',
    title: 'Bheemavaram Farm House',
    category: 'Residential',
    coverImage: bheemavaramFarmHouseImg,
    coverAlt: 'Bheemavaram Farm House cantilevered concrete and glass pavilion reflecting over water basin at twilight',
    archetype: 'bheemavaram',
    overview:
      'A cantilevered coastal residence suspended lightly above a tranquil reflecting water basin, pairing raw cast concrete with expansive glazing.',
    designIntent:
      'Conceived as an open horizontal horizon that captures cooling water breezes while shielding interior living spaces beneath deep structural eaves.',
    designApproach:
      'Two stacked concrete volumes cantilever gracefully over the water plane, dissolving the boundary between sheltered domestic calm and coastal twilight.',
    facts: {
      projectType: 'Coastal Pavilion Residence',
      location: 'Bheemavaram (Archive title)',
      scope: 'Architecture & Spatial Design',
      status: 'Featured work',
    },
    gallery: [
      {
        kind: 'image',
        src: bheemavaramFarmHouseImg,
        alt: 'Bheemavaram Farm House twilight exterior cantilevered over water basin',
        caption: 'Cantilevered concrete living pavilion reflected in the water basin',
      },
      {
        kind: 'image',
        src: bheemavaramFarmHouseImg,
        alt: 'Glazed corner living space glowing at dusk',
        caption: 'Corner glazing aperture and deep overhead eave protection',
        cropClass: 'gallery-crop-detail',
      },
      {
        kind: 'plate',
        archetype: 'bheemavaram',
        plateCode: '10.C',
        studyLabel: 'Cantilever & Water Basin Section',
        caption: 'Two-level overhang geometry above the perimeter reflecting plane',
      },
    ],
  },
];

export const categoryFilters = [
  'All Projects',
  'Religious & Spiritual',
  'Residential',
  'Educational',
  'Institutional',
  'Sports & Recreation',
] as const;

export const selectedProjectSlugs = [
  'hare-krishna-gokula-kshetram',
  'srihari-raju-farm-house',
  'farm-house',
  'gym-indoor-stadium',
  'yadadri-temple',
  'mgu-engineering-colleges',
];

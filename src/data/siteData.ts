export type RoutePath =
  | '/'
  | '/the-handoff'
  | '/menu-on-a-phone'
  | '/price-consistency';

export type SeamTag = 'general' | 'handoff' | 'menu' | 'price';

export function getDynamicCaptureDate(): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date());
}

export interface CuisineMenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  desc: string;
}

export interface CuisinePriceRow {
  dish: string;
  websitePrice: string;
  appPrice: string;
}

export interface CuisinePreset {
  id: string;
  label: string;
  restaurantName: string;
  sampleDomain: string;
  thirdPartyHost: string;
  pdfFilename: string;
  pdfSizeLabel: string;
  exitFriction: string;
  items: CuisineMenuItem[];
  priceRows: CuisinePriceRow[];
}

export const CUISINE_PRESETS: CuisinePreset[] = [
  {
    id: 'wood-fired-bistro',
    label: 'Wood-Fired Bistro',
    restaurantName: 'Oak & Hearth Bistro',
    sampleDomain: 'oakandhearthbistro.com',
    thirdPartyHost: 'order.thirdparty-pos.com/oak-hearth-104',
    pdfFilename: 'OakHearth_Dinner_Menu_Final.pdf',
    pdfSizeLabel: '14.5 MB PDF download',
    exitFriction:
      'Your site navigation disappears and the external portal opens directly on Retail Wine & Beverages instead of dinner mains.',
    items: [
      {
        id: 'wfb-1',
        name: 'Herb-Roasted Half Chicken',
        price: 24,
        category: 'Mains',
        desc: 'Charred lemon, blistered fingerling potatoes, pan jus',
      },
      {
        id: 'wfb-2',
        name: 'Smoked Ricotta Flatbread',
        price: 17,
        category: 'Shared',
        desc: 'Wood-oven blistered crust, roasted shallots, thyme',
      },
      {
        id: 'wfb-3',
        name: 'Braised Short Rib Sandwich',
        price: 19,
        category: 'Handhelds',
        desc: 'Toasted brioche, aged cheddar, pickled mustard seed',
      },
    ],
    priceRows: [
      { dish: 'Herb-Roasted Half Chicken', websitePrice: '$24.00', appPrice: '$27.50' },
      { dish: 'Smoked Ricotta Flatbread', websitePrice: '$17.00', appPrice: '$17.00' },
      { dish: 'Braised Short Rib Sandwich', websitePrice: '$19.00', appPrice: '$21.25' },
    ],
  },
  {
    id: 'coastal-seafood',
    label: 'Coastal Seafood',
    restaurantName: 'Harbor Pier Kitchen',
    sampleDomain: 'harborpierkitchen.com',
    thirdPartyHost: 'checkout.external-portal.net/harbor-pier',
    pdfFilename: 'HarborPier_Menu_Scan.png',
    pdfSizeLabel: '437px compressed image',
    exitFriction:
      'Your coastal palette vanishes on handoff and dish photos are replaced by generic gray placeholder boxes.',
    items: [
      {
        id: 'cs-1',
        name: 'Crispy Gulf Oyster Po-Boy',
        price: 18,
        category: 'Handhelds',
        desc: 'French loaf, shredded cabbage, house remoulade',
      },
      {
        id: 'cs-2',
        name: 'Pan-Seared Sea Scallops',
        price: 29,
        category: 'Mains',
        desc: 'Sweet corn puree, charred scallions, citrus butter',
      },
      {
        id: 'cs-3',
        name: 'Roasted Corn Chowder',
        price: 11,
        category: 'Starters',
        desc: 'Applewood bacon, fresh chives, oyster crackers',
      },
    ],
    priceRows: [
      { dish: 'Crispy Gulf Oyster Po-Boy', websitePrice: '$18.00', appPrice: '$17.00' },
      { dish: 'Pan-Seared Sea Scallops', websitePrice: '$29.00', appPrice: '$33.00' },
      { dish: 'Roasted Corn Chowder', websitePrice: '$11.00', appPrice: '$11.00' },
    ],
  },
  {
    id: 'taco-mezcal',
    label: 'Taco & Mezcal Kitchen',
    restaurantName: 'Mesa Verde Kitchen',
    sampleDomain: 'mesaverdekitchen.com',
    thirdPartyHost: 'menus.external-app.io/mesa-verde',
    pdfFilename: 'MesaVerde_Catering_Takeout.pdf',
    pdfSizeLabel: '17.2 MB multi-page PDF',
    exitFriction:
      'Guests tapping Order leave your domain completely and hit a generic sign-in wall before browsing tacos or enchiladas.',
    items: [
      {
        id: 'tm-1',
        name: 'Smoked Brisket Tacos (3)',
        price: 16,
        category: 'Tacos',
        desc: 'Heirloom corn tortillas, pickled onion, salsa verde',
      },
      {
        id: 'tm-2',
        name: 'Charred Street Corn Bowl',
        price: 13,
        category: 'Sides',
        desc: 'Cotija cheese, lime crema, toasted ancho chili',
      },
      {
        id: 'tm-3',
        name: 'Guajillo Roasted Enchiladas',
        price: 21,
        category: 'Mains',
        desc: 'Pulled chicken, black beans, queso fresco',
      },
    ],
    priceRows: [
      { dish: 'Smoked Brisket Tacos (3)', websitePrice: '$16.00', appPrice: '$18.50' },
      { dish: 'Charred Street Corn Bowl', websitePrice: '$13.00', appPrice: '$13.00' },
      { dish: 'Guajillo Roasted Enchiladas', websitePrice: '$21.00', appPrice: '$24.00' },
    ],
  },
  {
    id: 'hearth-skewer-grill',
    label: 'Hearth & Skewer Grill',
    restaurantName: 'Saffron Hearth Grill',
    sampleDomain: 'saffronhearthgrill.com',
    thirdPartyHost: 'toast.external-checkout.com/saffron-hearth',
    pdfFilename: 'SaffronHearth_Wine_List.docx',
    pdfSizeLabel: 'Word document download',
    exitFriction:
      'Dinner guests tapping Order Online are bounced onto an off-domain portal with unmapped dish photos and missing hours.',
    items: [
      {
        id: 'hsg-1',
        name: 'Slow-Braised Lamb Rice Platter',
        price: 22,
        category: 'Mains',
        desc: 'Aromatic spiced rice, heirloom carrots, roasted garlic',
      },
      {
        id: 'hsg-2',
        name: 'Hand-Folded Beef Dumplings (5)',
        price: 18,
        category: 'Mains',
        desc: 'Steamed pastry pockets, herb yogurt, cracked pepper',
      },
      {
        id: 'hsg-3',
        name: 'Charred Eggplant & Walnut Salad',
        price: 12,
        category: 'Starters',
        desc: 'Roasted peppers, fresh dill, pomegranate reduction',
      },
    ],
    priceRows: [
      { dish: 'Slow-Braised Lamb Rice Platter', websitePrice: '$22.00', appPrice: '$23.75' },
      { dish: 'Hand-Folded Beef Dumplings (5)', websitePrice: '$18.00', appPrice: '$19.50' },
      { dish: 'Charred Eggplant & Walnut Salad', websitePrice: '$12.00', appPrice: '$12.00' },
    ],
  },
];

export interface DiagnosisPattern {
  title: string;
  description: string;
  note: string;
}

export interface DiagnosisRouteContent {
  route: Exclude<RoutePath, '/'>;
  seamTag: Exclude<SeamTag, 'general'>;
  kicker: string;
  headline: string;
  subheadline: string;
  scenario: string;
  patterns: DiagnosisPattern[];
  untouched: string[];
  changes: string[];
  shortTitle: string;
  shortDesc: string;
}

export const DIAGNOSIS_ROUTES: Record<Exclude<RoutePath, '/'>, DiagnosisRouteContent> = {
  '/the-handoff': {
    route: '/the-handoff',
    seamTag: 'handoff',
    kicker: 'Seam 01 · Checkout Handoff',
    headline: 'Your Website Ends Where Ordering Begins.',
    subheadline:
      'Your site looks like your restaurant. The second a guest taps Order, the address bar jumps to an outside portal that drops your branding, your navigation, or your food photos.',
    scenario:
      'A diner taps Order Online expecting the dining room experience they just browsed — instead, the browser opens an outside URL landing on beverages, retail bottles, or gray placeholder cards.',
    patterns: [
      {
        title: 'Pattern A · Outside Domain Exit',
        description:
          'Homepage lives on the restaurant domain; both Order Online and Gift Cards open an external checkout domain.',
        note: 'Observed across independent restaurants using agency-built homepages paired with standard POS checkouts.',
      },
      {
        title: 'Pattern B · Wrong First Category',
        description:
          'Guest taps Order Takeout and lands directly on Retail Wine, Bubbles, or N/A Beverages before seeing any entree.',
        note: 'Observed in multiple audited full-service kitchens with high-craft dinner menus.',
      },
      {
        title: 'Pattern C · Stripped Food Photography',
        description:
          'Rich editorial food photos on the homepage vanish on the ordering screen into generic gray boxes or stock icons.',
        note: 'Observed when POS item photos are left unmapped during initial template setup.',
      },
    ],
    untouched: [
      'Your existing POS terminal and kitchen printer queue stay exactly as they are',
      'Your staff keeps the same workflow and training — zero second tablet',
      'Your menu pricing and existing vendor accounts remain untouched',
    ],
    changes: [
      'Ordering lives on a custom layer styled to match your existing website',
      'Guests browse food categories with real dish cards on your own address bar',
      'Live links switch only after technical confirmation and a verified first test order',
    ],
    shortTitle: 'The Handoff',
    shortDesc: 'Order button exits your domain',
  },
  '/menu-on-a-phone': {
    route: '/menu-on-a-phone',
    seamTag: 'menu',
    kicker: 'Seam 02 · Mobile Menu Format',
    headline: 'A Phone Is Not a Filing Cabinet.',
    subheadline:
      'Guests open your menu standing on a sidewalk over cellular data. If your menu forces a 15 MB PDF download, a compressed PNG, or a desktop file link, most of the screen turns into pinching and squinting.',
    scenario:
      'A guest taps Dinner Menu on a phone and gets a file download dialog, a blurry 437-pixel image, or five separate category tabs that each trigger another PDF.',
    patterns: [
      {
        title: 'Pattern A · Multi-Megabyte PDF Tabs',
        description:
          'Every menu category button triggers a separate 9 MB to 17 MB PDF download on a phone screen.',
        note: 'Observed even on websites built by specialized hospitality platforms.',
      },
      {
        title: 'Pattern B · Low-Resolution Image Scans',
        description:
          'Menu embedded as a narrow 437px screenshot or dated JPEG from years ago.',
        note: 'Observed across neighborhood spots where updating a graphic requires calling an old designer.',
      },
      {
        title: 'Pattern C · Dead Files & Unlinked Document Downloads',
        description:
          'Menu links pointing to .docx wine lists, broken routes, or local desktop file paths.',
        note: 'Observed in real audits where nobody inspected the mobile click path end to end.',
      },
    ],
    untouched: [
      'Your printed dining room menus and chef specials stay exactly as you run them',
      'Your POS catalog and pricing stay in your hands',
      'Your existing domain and brand photography remain yours',
    ],
    changes: [
      'Instant-loading mobile HTML menu with crisp typography and thumb-friendly category tabs',
      'Text updates handled for you — text a photo or note, receive a dated screenshot receipt back',
      'Pre-holiday sweep checks hours and seasonal items before major dining weekends',
    ],
    shortTitle: 'Menu on a Phone',
    shortDesc: 'PDF & image friction',
  },
  '/price-consistency': {
    route: '/price-consistency',
    seamTag: 'price',
    kicker: 'Seam 03 · Cross-Channel Price Parity',
    headline: 'Same Dish. Three Different Numbers.',
    subheadline:
      'When your website PDF, your POS ordering page, and third-party marketplaces drift out of sync, guests compare screens and lose confidence before they ever place an order.',
    scenario:
      'One dish matches across channels, another is higher on a marketplace, and a third is actually listed higher on your own website than inside your own POS ordering portal.',
    patterns: [
      {
        title: 'Pattern A · Partial Menu Drift',
        description:
          'Half the menu matches item-for-item while 3 signature dishes sit 10% to 25% higher on an outside app.',
        note: 'No flat platform fee explains half a menu drifting — usually left over from manual edits.',
      },
      {
        title: 'Pattern B · Website Higher Than Direct POS',
        description:
          'Your homepage menu shows $10 for an appetizer while your own POS checkout lists the same plate at $9.',
        note: 'Observed when printed PDFs get updated without syncing online pages.',
      },
      {
        title: 'Pattern C · Forgotten Catering & Event Forms',
        description:
          'Large group inquiries drop into raw mailto: email links or broken 404 pages instead of a working form.',
        note: 'Observed across restaurants offering private rooms for 20 to 300 guests.',
      },
    ],
    untouched: [
      'You keep complete control over what you charge on every channel',
      'No pressure to quit third-party marketplaces if they bring new guests',
      'Your kitchen workflow and POS tax/fee settings stay unchanged',
    ],
    changes: [
      'Menu pricing across your site and direct ordering layer is audited from one clean source',
      'Text a single price change and get a timestamped live screenshot receipt back',
      'Raw catering mailto: links are replaced with a clean inquiry form on your own domain',
    ],
    shortTitle: 'Price Consistency',
    shortDesc: 'Cross-channel mismatches',
  },
};

export interface GuestChecklistItem {
  id: number;
  group: 'The Handoff' | 'Menu on a Phone' | 'Price & Intake Consistency';
  prompt: string;
  detail: string;
}

export const GUEST_CHECKLIST_ITEMS: GuestChecklistItem[] = [
  {
    id: 1,
    group: 'The Handoff',
    prompt: 'Tapping Order keeps the guest on your own domain',
    detail: 'The browser address bar stays on yourrestaurant.com instead of bouncing to a third-party URL.',
  },
  {
    id: 2,
    group: 'The Handoff',
    prompt: 'The ordering screen matches your restaurant look and feel',
    detail: 'Typography, palette, and header navigation stay consistent from homepage to checkout.',
  },
  {
    id: 3,
    group: 'The Handoff',
    prompt: 'The Order link opens directly onto main food categories',
    detail: 'Guests do not land on retail wine, gift cards, or beverage add-ons first.',
  },
  {
    id: 4,
    group: 'The Handoff',
    prompt: 'Dish photography stays visible inside the ordering view',
    detail: 'Menu cards do not strip your photography into empty gray placeholder boxes.',
  },
  {
    id: 5,
    group: 'Menu on a Phone',
    prompt: 'Full menu loads as readable mobile HTML (zero PDF or image downloads)',
    detail: 'No pinch-zoom PDFs, tiny compressed PNGs, or .docx files on 4G.',
  },
  {
    id: 6,
    group: 'Menu on a Phone',
    prompt: 'Menu categories switch cleanly with thumb-sized tap targets',
    detail: 'Guests can browse Starters, Mains, and Drinks without downloading multi-megabyte files.',
  },
  {
    id: 7,
    group: 'Menu on a Phone',
    prompt: 'Seasonal specials and hours are current for today',
    detail: 'No past-holiday banners or stale event flyers remain published on the live site.',
  },
  {
    id: 8,
    group: 'Menu on a Phone',
    prompt: 'Phone number and street address work in one mobile tap',
    detail: 'No dummy template phone numbers or unlinked plain-text addresses.',
  },
  {
    id: 9,
    group: 'Price & Intake Consistency',
    prompt: 'Website menu prices match your linked checkout menu item for item',
    detail: 'Your site PDF or HTML menu never quotes a different number than your POS checkout.',
  },
  {
    id: 10,
    group: 'Price & Intake Consistency',
    prompt: 'You know exactly how third-party app prices compare to your own menu',
    detail: 'You have checked your top 5 dishes across every channel a guest can open.',
  },
  {
    id: 11,
    group: 'Price & Intake Consistency',
    prompt: 'Private dining & catering use a structured form instead of a raw mailto link',
    detail: 'Guests submitting event inquiries never hit an empty email app draft or 404 route.',
  },
  {
    id: 12,
    group: 'Price & Intake Consistency',
    prompt: 'Instagram bio and Google Business Order buttons point to your best guest path',
    detail: 'Visitors coming from search or social land on your verified ordering view, not an old file.',
  },
];

export function getScoreBand(score: number): { title: string; summary: string } {
  if (score <= 4) {
    return {
      title: 'Score Band: High Guest Friction',
      summary:
        'Guests encounter multiple handoff exits, file downloads, or unlinked info before completing a direct order.',
    };
  }
  if (score <= 8) {
    return {
      title: 'Score Band: Mixed Handoffs',
      summary:
        'Your main site communicates well, but specific mobile menu, parity, or checkout transitions break consistency.',
    };
  }
  if (score <= 11) {
    return {
      title: 'Score Band: Targeted Seam Gaps',
      summary:
        'Most of your guest journey holds together cleanly, with 1 to 4 targeted seam fixes left to clean up.',
    };
  }
  return {
    title: 'Score Band: Consistent Guest Path',
    summary:
      'Every checked item stays readable, aligned, and domain-consistent from menu browse through order handoff.',
  };
}

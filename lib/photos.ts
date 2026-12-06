// Every photo on the site. All are the market's own, from its website and Facebook page.
// Files are cropped by scripts/crop-images.mjs so no burned-in shop name, "SOF|MARKET" mark or logo stamp
// can show in any frame. Static imports give Next the intrinsic size and a blur placeholder for each,
// so nothing ever appears as an empty box while it loads.
import type { StaticImageData } from "next/image";

import storefront from "@/assets/photos/01-storefront-SOF-MARKET-sign-butterfly-mural-BEST.webp";
import atrium from "@/assets/photos/02-interior-atrium-two-floors-flag-balcony.webp";
import booth from "@/assets/photos/03-booth-one-of-a-kind-seashore-creations-french-doors.webp";
import bayLeather from "@/assets/photos/04-bay-leather-hats-belts-wall.webp";
import spoiledPet from "@/assets/photos/05-spoiled-pet-wall-brick-floor.webp";
import julias from "@/assets/photos/06-julias-asian-store-snack-shelves.webp";
import crab from "@/assets/photos/07-crab-sea-glass-art-framed.webp";
import comics from "@/assets/photos/08-comic-books-spinner-racks.webp";
import katelyns from "@/assets/photos/09-katelyns-custom-creations-fabric-albums.webp";
import navyOreos from "@/assets/photos/10-black-point-chocolate-navy-oreos.webp";
import cookies from "@/assets/photos/11-cakes-by-amanda-frankenstein-cookies.webp";
import bracelets from "@/assets/photos/12-leather-flower-bracelets.webp";
import chickens from "@/assets/photos/13-ceramic-chickens-farmhouse-decor.webp";
import kidsBooks from "@/assets/photos/14-kids-books-shelf.webp";
import countdown from "@/assets/photos/15-christmas-countdown-sign.webp";
import beerGardenYard from "@/assets/photos/16-beer-garden-yard-autumn-bunting.webp";
import snookball from "@/assets/photos/17-brudergarten-snookball-turf-yard.webp";
import picnic from "@/assets/photos/18-brudergarten-picnic-tables-umbrellas.webp";
import taps from "@/assets/photos/19-brudergarten-tap-wall.webp";
import flight from "@/assets/photos/20-brudergarten-beer-flight.webp";
import pretzel from "@/assets/photos/21-brudergarten-bavarian-pretzel-beer-cheese.webp";
import cocktail from "@/assets/photos/22-brudergarten-cocktail-on-bar.webp";
import sandwich from "@/assets/photos/24-botanic-roast-beef-sandwich-chips.webp";
import soup from "@/assets/photos/25-botanic-soup-and-panini.webp";
import salad from "@/assets/photos/26-botanic-salad-bowl.webp";
import bowl from "@/assets/photos/27-bowl-ramen-egg-roasted-corn.webp";
import barber from "@/assets/photos/28-olde-towne-barbershop-door.webp";
import tattoo from "@/assets/photos/29-ribshot-tattoo-neon-sign.webp";
import guitar from "@/assets/photos/30-leonardtown-music-hollowbody-guitar.webp";
import spaceAvailable from "@/assets/photos/31-space-available-vendor-sign.webp";

export type Photo = {
  src: StaticImageData;
  width: number;
  height: number;
  alt: string;
  /** object-position for cover crops */
  pos?: string;
};

const p = (src: StaticImageData, alt: string, pos?: string): Photo => ({ src, width: src.width, height: src.height, alt, pos });

export const PHOTOS = {
  storefront: p(
    storefront,
    "The front of Shepherd's Old Field Market on Duke Street in Leonardtown: SOF MARKET lettering on the facade, a black timber porch hung with string lights, and a rainbow butterfly mural on the cream wall",
    "40% 50%",
  ),
  atrium: p(
    atrium,
    "Inside the market from the upstairs balcony: a large American flag hangs in the two-story atrium over the booths, with shopfronts on both floors",
    "50% 30%",
  ),
  booth: p(
    booth,
    "One of a Kind Seashore Creations, a booth built like a little cottage with a tin roof and open white French doors, on the market's brick floor",
  ),
  bayLeather: p(bayLeather, "Bay Leather's wall of leather cowboy and outback hats above racks of belts, carved wallets and painted coin purses"),
  spoiledPet: p(spoiledPet, "The Spoiled Pet: Christmas dog sweaters, leashes in every colour, bandanas and toys above the red brick floor"),
  julias: p(julias, "Julia's Asian Store under its carved cherry blossom sign, with shelves of Pocky, mochi and Japanese snacks"),
  crab: p(crab, "A Maryland blue crab made of sea glass, framed in weathered wood"),
  comics: p(comics, "Vintage comic books on a black wire rack and an oak spinner rack"),
  katelyns: p(katelyns, "Fabric covered photo albums with lace and ruffles from Katelyn's Custom Creations, lined up on a wooden shelf", "50% 40%"),
  navyOreos: p(navyOreos, "Black Point Chocolates' chocolate dipped Oreos with yellow NAVY lettering and gold stars, labelled gluten free", "50% 40%"),
  cookies: p(cookies, "Cakes by Amanda's Frankenstein and monster sugar cookies, each one individually wrapped"),
  bracelets: p(bracelets, "Hand painted leather flower bracelets and cuffs in purple, pink and red, with a ladybug on a leaf"),
  chickens: p(chickens, "Black and white ceramic hens and a red rose dish on a reclaimed wood shelf", "50% 55%"),
  kidsBooks: p(kidsBooks, "A shelf of colourful children's picture books"),
  countdown: p(countdown, "The top of the market's handmade Christmas Countdown sign, wearing a Santa hat, in the front window"),
  beerGardenYard: p(beerGardenYard, "The Brudergarten yard behind the market seen through a web of string lights, with autumn trees and red, yellow and black bunting", "50% 45%"),
  snookball: p(snookball, "Snookball on the Brudergarten turf: giant pool-ball footballs, a wooden fence and a row of pennants"),
  picnic: p(picnic, "Wooden picnic tables under navy umbrellas on the Brudergarten gravel patio"),
  taps: p(taps, "A row of tap handles on white tile at the Brudergarten bar, with spirits on the shelves above"),
  flight: p(flight, "A flight of four Brudergarten beers, dark to golden, on a chalk-labelled paddle"),
  pretzel: p(pretzel, "A salted Bavarian pretzel with a cup of beer cheese at Brudergarten", "35% 50%"),
  cocktail: p(cocktail, "An iced amber cocktail with a black straw on the Brudergarten bar"),
  sandwich: p(sandwich, "A roast beef and cheese sandwich on seeded bread with kettle chips, from Botanic Deli and Cafe", "50% 45%"),
  soup: p(soup, "Broccoli cheddar soup with a pressed panini, from Botanic Deli and Cafe"),
  salad: p(salad, "A fresh salad bowl with sprouts, avocado, tomatoes and chickpeas, from Botanic Deli and Cafe"),
  // DRAFT: confirm this is a Bowl 29 dish. Captioned only as "From the market's kitchens".
  bowl: p(bowl, "A bowl with a jammy soy egg, charred corn, crispy chicken and green onion"),
  barber: p(barber, "The Olde Towne Barbershop door with a barber pole, a holiday wreath and an OPEN sign", "30% 50%"),
  tattoo: p(tattoo, "The glowing Ribshot Tattoos neon sign with a rainbow ribcage"),
  guitar: p(guitar, "A natural-finish hollow body electric guitar on display at Leonardtown Music Service", "50% 40%"),
  spaceAvailable: p(
    spaceAvailable,
    "The market's own sign: Space available. Do you have a unique product not already offered at SOF Market? Email MarketingSOFMarket@gmail.com for more information",
  ),
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof PHOTOS;

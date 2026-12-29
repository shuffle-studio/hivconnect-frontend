import type { StandardPhoto } from '../lib/photos';
import george from '../assets/photos/george-street-new-brunswick.jpg';
import test from '../assets/photos/rapid-test-elizabeth-nj.jpg';
import somerville from '../assets/photos/somerville-main-street.jpg';
import clinton from '../assets/photos/clinton-red-mill.jpg';
import woodbridge from '../assets/photos/woodbridge-main-street.jpg';
import colonial from '../assets/photos/colonial-park-cherry-trees.jpg';
import canal from '../assets/photos/canal-trail-plainsboro.jpg';
import homes from '../assets/photos/perth-amboy-homes.jpg';
import law from '../assets/photos/flemington-law-office.jpg';
import ferry from '../assets/photos/perth-amboy-ferry-slip.jpg';
import library from '../assets/photos/new-brunswick-library.jpg';
import station from '../assets/photos/somerville-station.jpg';
import apples from '../assets/photos/farmers-market-apples.jpg';
import roosevelt from '../assets/photos/roosevelt-park-edison.jpg';
import water from '../assets/photos/perth-amboy-waterfront.jpg';

// Free photos, nearly all from the three counties. Creative Commons asks for the
// photographer, the license and a link back, so all three travel with each one.
// Cropped from the originals; license plates are blurred.
const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, '_'))}`;

export const photos = {
  georgeStreet: { image: george, alt: 'Buses and cars on George Street in downtown New Brunswick.', credit: 'George Street, New Brunswick. Photo: Tomwsulcer, CC0.', source: commons('Rutgers University New Brunswick downtown George Street view street scene.jpg') },
  rapidTest: { image: test, alt: 'A counselor in blue gloves sits at a table with a rapid HIV test while two other people reach toward it.', credit: "A mobile testing van in Elizabeth, New Jersey. Photo: CDC, Gabrielle O'Meara.", source: 'https://wwwn.cdc.gov/phil/Details.aspx?pid=24857' },
  somerville: { image: somerville, alt: 'Main Street in Somerville on a summer evening, lined with leafy trees and brick shops.', credit: 'Main Street, Somerville. Photo: Famartin, CC BY-SA 4.0.', source: commons('2018-05-29 19 13 00 View east along New Jersey State Route 28 (Main Street) at Union Street in Somerville, Somerset County, New Jersey.jpg') },
  clinton: { image: clinton, alt: 'The Red Mill beside a waterfall in Clinton, with trees in spring colors.', credit: 'The Red Mill, Clinton. Photo: Ian Dixon, CC0.', source: commons('Clinton New Jersey (207945583).jpeg') },
  woodbridge: { image: woodbridge, alt: 'Main Street in Woodbridge under a blue sky with bright clouds.', credit: 'Main Street, Woodbridge. Photo: Mr. Matté, CC BY-SA 4.0.', source: commons('CR 514 eb in downtown Woodbridge, NJ, Nov. 2025.jpg') },
  colonialPark: { image: colonial, alt: 'A bench under a pink cherry tree in full bloom, beside the water in Colonial Park.', credit: 'Colonial Park, Somerset County. Photo: Ekem, CC BY-SA 4.0.', source: commons('Colonial.Park.NJ.2020.jpg') },
  canal: { image: canal, alt: 'A sunny path between trees and water on the canal trail in Plainsboro.', credit: 'Canal trail, Plainsboro. Photo: Ryan Hodnett, CC BY-SA 4.0.', source: commons('Delaware and Raritan Canal Trail - Plainsboro Township, New Jersey 2023-04-20.jpg') },
  homes: { image: homes, alt: 'Old houses on a green hillside street in Perth Amboy.', credit: 'Perth Amboy. Photo: Great One, public domain.', source: commons('Victorian homes in Perth Amboy, New Jersey.jpg') },
  lawOffice: { image: law, alt: 'A small white building with columns, once a law office, on Main Street in Flemington.', credit: 'Main Street, Flemington. Photo: Zeete, CC BY-SA 4.0.', source: commons('59 Main Street, Flemington, NJ.jpg') },
  ferry: { image: ferry, alt: 'The yellow ferry building at the foot of Smith Street in Perth Amboy.', credit: 'The old ferry slip, Perth Amboy. Photo: Hudconja, CC BY-SA 3.0.', source: commons('Perth Amboy Ferry Slip foot of Smith Street.jpg') },
  waterfront: { image: water, alt: 'A sailboat on blue water off the Perth Amboy waterfront.', credit: 'The waterfront, Perth Amboy. Photo: Hudconja, CC BY-SA 3.0.', source: commons('Perth Amboy waterfront Arthur Kill.jpg') },
  library: { image: library, alt: 'The New Brunswick Free Public Library, with stone columns and steps up to the door.', credit: 'New Brunswick Free Public Library. Photo: Zeete, CC BY-SA 4.0.', source: commons('Free Public Library, New Brunswick, NJ.jpg') },
  station: { image: station, alt: 'The platform at Somerville train station on a sunny day.', credit: 'Somerville station. Photo: Adam Moss, CC BY-SA 2.0.', source: commons('Somerville Station (16571385534).jpg') },
  apples: { image: apples, alt: 'A wooden crate of green and gold apples at a farmers market.', credit: 'Apples at a farmers market. Photo: Ed Yourdon, CC BY-SA 2.0.', source: commons('Roxbury Russet.jpg') },
  rooseveltPark: { image: roosevelt, alt: 'A footbridge over the water in Roosevelt Park, with geese swimming and snow on the banks.', credit: 'Roosevelt Park, Edison. Photo: Sujit kumar, CC BY-SA 4.0.', source: commons('Roosevelt Park.jpg') },
} satisfies Record<string, StandardPhoto>;

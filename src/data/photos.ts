import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';
import type { Locale } from '../site.config';

// Every photo on the site, with alt text in both languages.
// Alt text describes the garment (what a visitor or search engine needs to know),
// not the model, and never names a model. Only the portraits of Thenu name her.
//
// To add photos: run `npm run images`, then add an entry here with the file name
// (without .jpg) as the key.

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/**/*.jpg', { eager: true });

export type Collection = 'collection-2026' | 'summer-2025' | 'forest' | 'butterfly-lace' | 'painted' | 'bridal' | 'portrait';

interface PhotoInfo {
  collection: Collection;
  alt: Record<Locale, string>;
}

const INFO: Record<string, PhotoInfo> = {
  // Portraits of Thenu herself (not shown in the portfolio galleries)
  'thenu-fashion-designer-tampere-portrait': {
    collection: 'portrait',
    alt: {
      en: 'Thenu, fashion designer in Tampere, smiling on a studio stool in a peach blazer and white trousers',
      fi: 'Tamperelainen muotisuunnittelija Thenu hymyilee studiojakkaralla persikanvärisessä bleiserissä ja valkoisissa housuissa',
    },
  },
  'thenu-fashion-designer-seated-portrait': {
    collection: 'portrait',
    alt: {
      en: 'Portrait of Thenu, the designer behind Tikki ja Tyyli, seated in a peach blazer and lace top',
      fi: 'Muotokuva Thenusta, Tikki ja Tyylin suunnittelijasta, istumassa persikanvärisessä bleiserissä ja pitsitopissa',
    },
  },

  // The 2026 Collection, studio shoot 2026
  'thenu-design-red-organza-gown-puff-sleeves-portrait': {
    collection: 'collection-2026',
    alt: {
      en: 'Red organza gown with puff sleeves and a cut-out bodice, designed by Thenu in Tampere',
      fi: 'Punainen organzainen juhlapuku puhvihihoilla ja avoimella yläosalla, Thenun suunnittelema Tampereella',
    },
  },
  'thenu-design-red-organza-gown-puff-sleeves-seated': {
    collection: 'collection-2026',
    alt: {
      en: 'Red organza gown with a full layered skirt and puff sleeves, shown seated',
      fi: 'Punainen organzapuku, jossa kerroksellinen täyteläinen helma ja puhvihihat, istuva asento',
    },
  },
  'thenu-design-red-organza-gown-back-view': {
    collection: 'collection-2026',
    alt: {
      en: 'Back view of the red organza gown with lace-up detail and flowing train',
      fi: 'Punainen organzapuku takaa: nyörityskoriste ja laskeutuva laahus',
    },
  },
  'thenu-design-teal-halter-gown-front-slit': {
    collection: 'collection-2026',
    alt: {
      en: 'Teal halter-neck gown with a front slit and plum ruffle trim',
      fi: 'Petroolinvärinen niskanauhallinen juhlapuku, jossa etuhalkio ja luumunvärinen röyhelökoriste',
    },
  },
  'thenu-design-teal-halter-gown-back-bow': {
    collection: 'collection-2026',
    alt: {
      en: 'Back of the teal halter gown tied with a large plum satin bow',
      fi: 'Petroolinvärinen juhlapuku takaa, vyötäröllä suuri luumunvärinen satiinirusetti',
    },
  },
  'thenu-design-teal-gown-red-shoulder-drape': {
    collection: 'collection-2026',
    alt: {
      en: 'Fitted teal gown with an asymmetric red draped shoulder',
      fi: 'Vartalonmyötäinen petroolinvärinen juhlapuku, jossa epäsymmetrinen punainen olkadrapeeraus',
    },
  },
  'thenu-design-teal-gown-red-shoulder-drape-side': {
    collection: 'collection-2026',
    alt: {
      en: 'Side view of the teal gown with red shoulder drape and floor-length skirt',
      fi: 'Petroolinvärinen juhlapuku sivulta: punainen olkadrapeeraus ja maahan ulottuva helma',
    },
  },
  'thenu-design-teal-and-red-organza-gowns-duo': {
    collection: 'collection-2026',
    alt: {
      en: 'Two gowns side by side: teal with a red drape and red organza with puff sleeves',
      fi: 'Kaksi juhlapukua rinnakkain: petroolinvärinen puku punaisella drapeerauksella ja punainen organzapuku puhvihihoilla',
    },
  },
  'thenu-design-cobalt-blue-strapless-gown-floral-applique': {
    collection: 'collection-2026',
    alt: {
      en: 'Cobalt blue strapless gown with 3D floral appliqués on the bodice',
      fi: 'Koboltinsininen olkaimeton juhlapuku, jonka yläosassa kolmiulotteiset kukka-applikaatiot',
    },
  },
  'thenu-design-cobalt-blue-gown-back-bow': {
    collection: 'collection-2026',
    alt: {
      en: 'Back of the cobalt blue gown with a sculpted bow and full skirt',
      fi: 'Koboltinsininen juhlapuku takaa: muotoiltu rusetti ja täyteläinen helma',
    },
  },
  'thenu-design-pink-bronze-draped-gown-tulle-collar': {
    collection: 'collection-2026',
    alt: {
      en: 'Pink and white gown with a bronze satin drape and a pleated tulle collar',
      fi: 'Vaaleanpunavalkoinen juhlapuku, pronssinen satiinidrapeeraus ja laskostettu tyllikaulus',
    },
  },
  'thenu-design-2026-collection-group': {
    collection: 'collection-2026',
    alt: {
      en: 'Models wearing the Thenu 2026 collection in teal, cobalt, plum and red',
      fi: 'Mallit Thenun Mallisto 2026 -kokoelmassa: petrooli, koboltti, luumu ja punainen',
    },
  },
  'thenu-design-2026-collection-group-back-view': {
    collection: 'collection-2026',
    alt: {
      en: 'Six gowns from the 2026 collection, two seen from behind, with satin bows, open backs and draped skirts',
      fi: 'Kuusi Mallisto 2026 -juhlapukua, kaksi takaa kuvattuna: satiinirusetit, avoimet selät ja drapeeratut helmat',
    },
  },
  'thenu-design-teal-and-red-gowns-trio': {
    collection: 'collection-2026',
    alt: {
      en: 'Three gowns from the collection: teal halter, teal and red, and red organza',
      fi: 'Kolme malliston juhlapukua: petroolinvärinen niskanauhapuku, petroolin ja punaisen yhdistelmä ja punainen organzapuku',
    },
  },
  'thenu-design-plum-halter-gown-trio': {
    collection: 'collection-2026',
    alt: {
      en: 'Plum halter gown with blue trim, a pink and bronze gown and a cobalt gown',
      fi: 'Luumunvärinen niskanauhallinen puku sinisellä reunuksella, vaaleanpunapronssinen puku ja kobolttipuku',
    },
  },
  'thenu-design-gowns-trio-seated': {
    collection: 'collection-2026',
    alt: {
      en: 'Three gowns in plum, pink and bronze, and cobalt blue',
      fi: 'Kolme juhlapukua: luumu, vaaleanpunapronssinen ja koboltinsininen',
    },
  },
  'thenu-design-mustard-floral-shirt-dress': {
    collection: 'collection-2026',
    alt: {
      en: 'Mustard yellow shirt dress with a blue floral print and wide sleeves',
      fi: 'Sinapinkeltainen paitamekko sinisellä kukkakuosilla ja leveillä hihoilla',
    },
  },
  'thenu-design-mustard-floral-dress-in-motion': {
    collection: 'collection-2026',
    alt: {
      en: 'The mustard floral dress in motion, showing its wide flowing skirt',
      fi: 'Sinapinkeltainen kukkamekko liikkeessä, leveä laskeutuva helma',
    },
  },

  // Summer collection, outdoor shoot 2025
  'thenu-design-floral-dress-lupin-field-tampere': {
    collection: 'summer-2025',
    alt: {
      en: 'Pink floral summer dress in a field of purple lupins in Finland',
      fi: 'Vaaleanpunainen kukkakuvioinen kesämekko violettien lupiinien keskellä',
    },
  },
  'thenu-design-pink-floral-dress-lupin-field': {
    collection: 'summer-2025',
    alt: {
      en: 'Pink floral halter dress among blooming lupins on a Finnish summer day',
      fi: 'Kukkakuvioinen niskanauhamekko kukkivien lupiinien keskellä suomalaisena kesäpäivänä',
    },
  },
  'thenu-design-lilac-dress-among-lupins': {
    collection: 'summer-2025',
    alt: {
      en: 'Lilac dress among purple and pink lupins',
      fi: 'Liila mekko violettien ja vaaleanpunaisten lupiinien keskellä',
    },
  },
  'thenu-design-floral-dress-blue-tulle-skirt-lupins': {
    collection: 'summer-2025',
    alt: {
      en: 'Floral bodice dress with a layered blue tulle skirt in a lupin meadow',
      fi: 'Kukkakuvioinen mekko kerroksellisella sinisellä tyllihelmalla lupiininiityllä',
    },
  },
  'thenu-design-floral-dress-lupin-bouquet': {
    collection: 'summer-2025',
    alt: {
      en: 'Floral dress with a blue tulle skirt, holding a bouquet of lupins',
      fi: 'Kukkakuvioinen mekko sinisellä tyllihelmalla, sylissä lupiinikimppu',
    },
  },
  'thenu-design-cobalt-dress-grey-tulle-skirt': {
    collection: 'summer-2025',
    alt: {
      en: 'Cobalt blue dress with a voluminous grey tulle skirt, photographed outdoors',
      fi: 'Koboltinsininen mekko runsaalla harmaalla tyllihelmalla, kuvattu ulkona',
    },
  },
  'thenu-design-brown-print-high-low-maxi-dress': {
    collection: 'summer-2025',
    alt: {
      en: 'Brown geometric print maxi dress with a high-low hem and halter neck',
      fi: 'Ruskea graafisesti kuvioitu maksimekko, epäsymmetrinen helma ja niskanauha',
    },
  },
  'thenu-design-brown-print-halter-maxi-dress': {
    collection: 'summer-2025',
    alt: {
      en: 'Brown print halter maxi dress photographed in a green garden',
      fi: 'Ruskea kuvioitu niskanauhallinen maksimekko vehreässä puutarhassa',
    },
  },
  'thenu-design-floral-crop-top-wrap-skirt-set': {
    collection: 'summer-2025',
    alt: {
      en: 'Floral crop top and matching wrap maxi skirt in soft pink and blue',
      fi: 'Kukkakuvioinen lyhyt toppi ja yhteensopiva kietaisuhame vaaleanpunaisessa ja sinisessä',
    },
  },
  'thenu-design-floral-ruffle-crop-top-set-portrait': {
    collection: 'summer-2025',
    alt: {
      en: 'Close-up of a floral ruffle crop top and skirt set',
      fi: 'Lähikuva kukkakuvioisesta röyhelötopista ja hameesta',
    },
  },
  'thenu-design-lilac-floral-ruffle-two-piece': {
    collection: 'summer-2025',
    alt: {
      en: 'Lilac floral two-piece with an asymmetric ruffle top',
      fi: 'Liila kukkakuvioinen kaksiosainen asu, jossa epäsymmetrinen röyhelötoppi',
    },
  },
  'thenu-design-lilac-floral-ruffle-mini-dress': {
    collection: 'summer-2025',
    alt: {
      en: 'Lilac floral mini dress with ruffled neckline and tiered skirt',
      fi: 'Liila kukkakuvioinen minimekko röyhelöpääntiellä ja kerroshelmalla',
    },
  },
  'thenu-design-lilac-ruffle-dress-white-fence': {
    collection: 'summer-2025',
    alt: {
      en: 'Lilac ruffle dress photographed by a white wooden fence',
      fi: 'Liila röyhelömekko valkoisen puuaidan edessä',
    },
  },
  'thenu-design-pale-yellow-ruffle-mini-dress': {
    collection: 'summer-2025',
    alt: {
      en: 'Pale yellow strapless mini dress with ruffles, styled with white sneakers',
      fi: 'Vaaleankeltainen olkaimeton röyhelöminimekko valkoisten tennareiden kanssa',
    },
  },
  'thenu-design-magenta-floral-top-and-skirt': {
    collection: 'summer-2025',
    alt: {
      en: 'Magenta floral top with wide sleeves and a matching magenta skirt',
      fi: 'Magentanvärinen kukkakuvioinen leveähihainen yläosa ja yhteensopiva hame',
    },
  },
  'thenu-design-magenta-floral-crop-top': {
    collection: 'summer-2025',
    alt: {
      en: 'Magenta and white floral crop top with a magenta skirt',
      fi: 'Magenta-valkoinen kukkakuvioinen lyhyt toppi ja magentanvärinen hame',
    },
  },
  'thenu-design-mint-floral-puff-sleeve-dress': {
    collection: 'summer-2025',
    alt: {
      en: 'Mint green floral dress with one off-the-shoulder puff sleeve and a pink bow strap',
      fi: 'Mintunvihreä kukkakuvioinen mekko, jossa yksi puhvihiha ja vaaleanpunainen rusettiolkain',
    },
  },
  'thenu-design-green-leaf-print-summer-dress': {
    collection: 'summer-2025',
    alt: {
      en: 'White summer dress with a green leaf print and tie straps',
      fi: 'Valkoinen kesämekko vihreällä lehtikuosilla ja solmittavilla olkaimilla',
    },
  },

  // Album: olive gown in the forest
  'thenu-design-olive-lace-gown-forest-stream': {
    collection: 'forest',
    alt: {
      en: 'Olive satin gown with a lace halter bodice and lace hem, worn with a crown on the rocks of a forest stream',
      fi: 'Oliivinvihreä satiinipuku pitsisellä niskanauhayläosalla ja pitsihelmalla, kruunun kanssa metsäpuron kivillä',
    },
  },
  'thenu-design-olive-lace-gown-forest-rock': {
    collection: 'forest',
    alt: {
      en: 'Olive satin and lace gown worn with a crown, seated on a mossy rock in a sunlit forest',
      fi: 'Oliivinvihreä satiini- ja pitsipuku kruunun kanssa, istuva asento sammaleisella kivellä aurinkoisessa metsässä',
    },
  },
  'thenu-design-olive-lace-gown-forest-shade': {
    collection: 'forest',
    alt: {
      en: 'Olive satin gown with a deep lace hem, seated on a rock in forest shade',
      fi: 'Oliivinvihreä satiinipuku leveällä pitsihelmalla, istuva asento kivellä metsän varjossa',
    },
  },
  'thenu-design-olive-lace-gown-stream-water': {
    collection: 'forest',
    alt: {
      en: 'Olive satin gown beside a stream, water running through an open hand',
      fi: 'Oliivinvihreä satiinipuku puron äärellä, vesi valuu avoimesta kädestä',
    },
  },
  'thenu-design-olive-lace-gown-wooden-bridge': {
    collection: 'forest',
    alt: {
      en: 'Lace halter bodice of the olive gown, photographed on a wooden bridge in evening light',
      fi: 'Oliivinvihreän puvun pitsinen niskanauhayläosa puusillalla ilta-auringossa',
    },
  },
  'thenu-design-olive-lace-gown-ferns': {
    collection: 'forest',
    alt: {
      en: 'Lace and satin bodice of the olive gown among green ferns',
      fi: 'Oliivinvihreän puvun pitsi- ja satiiniyläosa vihreiden saniaisten keskellä',
    },
  },

  // Album: red gown with butterfly lace, photographed by granite walls in 2026
  'thenu-design-red-gown-blue-butterfly-lace-butterfly': {
    collection: 'butterfly-lace',
    alt: {
      en: 'Red gown with a lace-trimmed neckline and blue butterfly lace drape, holding a shimmering fabric butterfly',
      fi: 'Punainen juhlapuku pitsireunaisella pääntiellä ja sinisellä perhospitsillä, kädessä kimalteleva kangasperhonen',
    },
  },
  'thenu-design-red-gown-blue-butterfly-lace-stone-arch': {
    collection: 'butterfly-lace',
    alt: {
      en: 'Red gown with long blue butterfly lace sleeves in front of an arched stone doorway',
      fi: 'Punainen juhlapuku pitkillä sinisillä perhospitsihihoilla kaarevan kivioven edessä',
    },
  },
  'thenu-design-red-gown-blue-butterfly-lace-profile': {
    collection: 'butterfly-lace',
    alt: {
      en: 'Side view of the red gown with flowing blue butterfly lace sleeves against a granite wall',
      fi: 'Punainen juhlapuku sivulta, laskeutuvat siniset perhospitsihihat graniittiseinää vasten',
    },
  },
  'thenu-design-red-gown-blue-butterfly-lace-back-view': {
    collection: 'butterfly-lace',
    alt: {
      en: 'Back view of the red gown with a lace-up bodice, a satin bow and wide blue lace sleeves',
      fi: 'Punainen juhlapuku takaa: nyöritetty yläosa, satiinirusetti ja leveät siniset pitsihihat',
    },
  },
  'thenu-design-red-gown-blue-butterfly-lace-frozen-flower': {
    collection: 'butterfly-lace',
    alt: {
      en: 'Blue butterfly lace sleeve with a gathered edge, beside a red flower frozen in ice',
      fi: 'Sininen perhospitsihiha poimutetulla reunalla ja jäähän jäädytetty punainen kukka',
    },
  },
  'thenu-design-red-gown-blue-butterfly-lace-granite-steps': {
    collection: 'butterfly-lace',
    alt: {
      en: 'Red gown and blue butterfly lace overlay spread over granite steps',
      fi: 'Punainen juhlapuku ja sininen perhospitsi levittäytyvät graniittiportaille',
    },
  },
  'thenu-design-red-gown-blue-butterfly-lace-steps-smiling': {
    collection: 'butterfly-lace',
    alt: {
      en: 'Off-the-shoulder red gown with blue butterfly lace sleeves, seated on stone steps',
      fi: 'Olkapäät paljastava punainen juhlapuku sinisillä perhospitsihihoilla, istuva asento kiviportailla',
    },
  },
  'thenu-design-red-gown-blue-butterfly-lace-wind': {
    collection: 'butterfly-lace',
    alt: {
      en: 'Red gown with blue butterfly lace drapes, seated on a granite wall in the wind',
      fi: 'Punainen juhlapuku sinisillä perhospitsidrapeerauksilla, istuva asento graniittimuurilla tuulessa',
    },
  },

  // Album: hand-painted garments, studio shoot 2026
  'thenu-design-gold-organza-skirt-ruffled-top': {
    collection: 'painted',
    alt: {
      en: 'Gold organza skirt with a sweeping sheer train and a ruffled gold top',
      fi: 'Kultainen organzahame läpikuultavalla laahuksella ja röyhelöity kultainen toppi',
    },
  },
  'thenu-design-mint-gown-gold-painted-ruffle': {
    collection: 'painted',
    alt: {
      en: 'Mint A-line gown with painted gold flowers, a gold shoulder ruffle and a gold hem',
      fi: 'Mintunvihreä A-linjainen puku, maalattuja kultaisia kukkia, kultainen olkaröyhelö ja kultainen helma',
    },
  },
  'thenu-design-painted-wrap-top-coral-cape': {
    collection: 'painted',
    alt: {
      en: 'Hand-painted wrap top with a coral cape in motion over a dusty pink skirt',
      fi: 'Käsin maalattu kietaisutoppi, liehuva korallinpunainen viitta ja vanha roosa hame',
    },
  },
  'thenu-design-yellow-painted-dress-terracotta-cape': {
    collection: 'painted',
    alt: {
      en: 'Yellow mini dress with bright painted brushstrokes, worn with a terracotta and turquoise cape',
      fi: 'Keltainen minimekko värikkäillä siveltimenvedoilla sekä terrakotan ja turkoosin värinen viitta',
    },
  },
  'thenu-design-green-pleated-gown-painted-train': {
    collection: 'painted',
    alt: {
      en: 'Green pleated gown with a leaf shoulder detail and a long painted beige train',
      fi: 'Vihreä pliseerattu puku lehtikoristeisella olkaimella ja pitkällä maalatulla beigellä laahuksella',
    },
  },
  'thenu-design-olive-and-mint-painted-gowns-duo': {
    collection: 'painted',
    alt: {
      en: 'Two long gowns back to back: olive with a white collar, and mint with a gold ruffle',
      fi: 'Kaksi pitkää pukua selätysten: oliivinvihreä valkoisella kauluksella ja mintunvihreä kultaröyhelöllä',
    },
  },
  'thenu-design-white-dress-painted-ruffle-green-bow': {
    collection: 'painted',
    alt: {
      en: 'White mini dress with one puff sleeve, a painted ruffle and a green velvet shoulder bow',
      fi: 'Valkoinen minimekko yhdellä puhvihihalla, maalatulla röyhelöllä ja vihreällä samettirusetilla',
    },
  },
  'thenu-design-cream-painted-tunic-burgundy-skirt': {
    collection: 'painted',
    alt: {
      en: 'Long cream tunic with a painted hem and collar over a burgundy skirt, side view',
      fi: 'Pitkä kermanvärinen tunika maalatulla helmalla ja kauluksella viininpunaisen hameen päällä, sivulta',
    },
  },
  'thenu-design-green-crop-top-gold-painted-panel': {
    collection: 'painted',
    alt: {
      en: 'Green cropped top and black trousers with a green panel of gold painted suns and stars',
      fi: 'Vihreä napatoppi ja mustat housut, joissa vihreä paneeli kultaisin maalatuin auringoin ja tähdin',
    },
  },
  'thenu-design-plum-waistcoat-painted-trousers': {
    collection: 'painted',
    alt: {
      en: 'Menswear: plum waistcoat with a gold painted lapel and wide trousers with a painted panel',
      fi: 'Miesten asu: luumunvärinen liivi kultamaalatulla kauluksella ja leveät housut maalatulla paneelilla',
    },
  },
  'thenu-design-painted-menswear-trio': {
    collection: 'painted',
    alt: {
      en: 'Three hand-painted menswear looks: a colour-block shirt, a fringed black shirt and a plum waistcoat',
      fi: 'Kolme käsin maalattua miesten asua: kaksivärinen paita, hapsukoristeinen musta paita ja luumunvärinen liivi',
    },
  },
  'thenu-design-red-corset-grey-painted-train': {
    collection: 'painted',
    alt: {
      en: 'Red corset with a short grey skirt and a long hand-painted train, side view',
      fi: 'Punainen korsetti, lyhyt harmaa hame ja pitkä käsin maalattu laahus, sivulta',
    },
  },
  'thenu-design-painted-top-pink-skirt-coral-cape': {
    collection: 'painted',
    alt: {
      en: 'Painted wrap top, dusty pink skirt with a slit and a long coral cape',
      fi: 'Maalattu kietaisutoppi, halkiollinen vanha roosa hame ja pitkä korallinpunainen viitta',
    },
  },
  'thenu-design-olive-dress-flower-painted-collar': {
    collection: 'painted',
    alt: {
      en: 'Draped olive dress with a cream collar panel painted with flowers',
      fi: 'Drapeerattu oliivinvihreä mekko, jonka kermanväriseen kauluspaneeliin on maalattu kukkia',
    },
  },
  'thenu-design-turquoise-ruffle-back-gown': {
    collection: 'painted',
    alt: {
      en: 'Back view of a turquoise gown with a ruffled open back and a terracotta drape',
      fi: 'Turkoosi puku takaa: röyhelöity avoin selkä ja terrakotanvärinen drapeeraus',
    },
  },
  'thenu-design-white-dress-drawn-puff-sleeve': {
    collection: 'painted',
    alt: {
      en: 'Puff sleeve of a white dress covered in colourful hand-drawn lines and flowers',
      fi: 'Valkoisen mekon puhvihiha, jota peittävät värikkäät käsin piirretyt viivat ja kukat',
    },
  },

  // Album: bridal looks and a black menswear outfit, photographed in the countryside
  'thenu-design-white-lace-bridal-look-horse': {
    collection: 'bridal',
    alt: {
      en: 'White lace bridal look with gold jewellery and a long lace train, beside a white horse in a field',
      fi: 'Valkoinen pitsinen morsiusasu kultakoruilla ja pitkällä pitsilaahuksella valkoisen hevosen vierellä pellolla',
    },
  },
  'thenu-design-white-lace-bridal-look-side-view': {
    collection: 'bridal',
    alt: {
      en: 'White bridal look with puff sleeves, a lace front panel and layered gold necklaces, side view',
      fi: 'Valkoinen morsiusasu puhvihihoilla, pitsipaneelilla ja kerroksellisilla kultakaulakoruilla, sivulta',
    },
  },
  'thenu-design-white-lace-bridal-look-field': {
    collection: 'bridal',
    alt: {
      en: 'White lace bridal look with puff sleeves and a lace train falling from the shoulder',
      fi: 'Valkoinen pitsinen morsiusasu puhvihihoilla ja olkapäältä laskeutuvalla pitsilaahuksella',
    },
  },
  'thenu-design-white-lace-bridal-look-horse-portrait': {
    collection: 'bridal',
    alt: {
      en: 'Lace bodice of the white bridal look with a gold headpiece and necklaces, beside a white horse',
      fi: 'Valkoisen morsiusasun pitsiyläosa, kultainen otsakoru ja kaulakorut valkoisen hevosen vierellä',
    },
  },
  'thenu-design-ivory-bridal-gown-red-barn': {
    collection: 'bridal',
    alt: {
      en: 'Ivory bridal gown with a long chiffon train beside a white horse at a red barn',
      fi: 'Norsunluunvalkoinen hääpuku pitkällä laahuksella valkoisen hevosen vierellä punaisen ladon edessä',
    },
  },
  'thenu-design-ivory-bridal-gown-train-horse': {
    collection: 'bridal',
    alt: {
      en: 'Ivory bridal gown with its sheer train spread on the ground, next to a white horse',
      fi: 'Norsunluunvalkoinen hääpuku, jonka läpikuultava laahus levittäytyy maahan, vierellä valkoinen hevonen',
    },
  },
  'thenu-design-white-lace-bridal-look-gold-jewellery': {
    collection: 'bridal',
    alt: {
      en: 'White lace bridal look with puff sleeves, a peplum waist and traditional gold jewellery',
      fi: 'Valkoinen pitsinen morsiusasu puhvihihoilla, peplum-vyötäröllä ja perinteisillä kultakoruilla',
    },
  },
  'thenu-design-white-lace-bridal-look-detail': {
    collection: 'bridal',
    alt: {
      en: 'Close-up of the white lace bridal skirt with scalloped trim and a gold hand ornament',
      fi: 'Lähikuva valkoisesta pitsisestä morsiushameesta, aaltoreunasta ja kultaisesta käsikorusta',
    },
  },
  'thenu-design-white-lace-bridal-look-landscape': {
    collection: 'bridal',
    alt: {
      en: 'White lace bridal look with a long train, standing with a white horse in an open field',
      fi: 'Valkoinen pitsinen morsiusasu pitkällä laahuksella valkoisen hevosen vierellä avoimella pellolla',
    },
  },
  'thenu-design-black-tunic-music-video-look': {
    collection: 'bridal',
    alt: {
      en: 'Black tunic with a pointed front and a fabric flower collar, custom made for a music video, in an open field',
      fi: 'Musiikkivideota varten tehty musta tunika, jossa on terävä etuhelma ja kangaskukkakaulus, avoimella pellolla',
    },
  },
  'thenu-design-black-tunic-textured-collar-guitar': {
    collection: 'bridal',
    alt: {
      en: 'Menswear custom made for a music video: black tunic with a fabric flower collar, worn with a guitar',
      fi: 'Musiikkivideota varten tehty miesten asu: musta tunika kangaskukkakauluksella, kädessä kitara',
    },
  },
  'thenu-design-black-tunic-wide-trousers-field': {
    collection: 'bridal',
    alt: {
      en: 'Menswear: asymmetric black tunic with a fabric flower collar and wide trousers in a stubble field',
      fi: 'Miesten asu: epäsymmetrinen musta tunika kangaskukkakauluksella ja leveät housut sänkipellolla',
    },
  },
};

export interface Photo {
  key: string;
  src: ImageMetadata;
  collection: Collection;
  alt: Record<Locale, string>;
}

const all: Photo[] = Object.entries(files).map(([path, mod]) => {
  const key = path.split('/').pop()!.replace(/\.jpg$/, '');
  const info = INFO[key];
  if (!info) throw new Error(`Missing alt text in src/data/photos.ts for "${key}"`);
  return { key, src: mod.default, ...info };
});

export function photo(key: string): Photo {
  const found = all.find((p) => p.key === key);
  if (!found) throw new Error(`Unknown photo "${key}"`);
  return found;
}

/** Albums with a hand-picked layout: one inner list per row on wide screens. Every photo is
 *  shown whole. */
export const ALBUMS: Partial<Record<Collection, string[][]>> = {
  forest: [
    ['thenu-design-olive-lace-gown-forest-stream', 'thenu-design-olive-lace-gown-forest-rock'],
    ['thenu-design-olive-lace-gown-forest-shade', 'thenu-design-olive-lace-gown-stream-water'],
    ['thenu-design-olive-lace-gown-wooden-bridge', 'thenu-design-olive-lace-gown-ferns'],
  ],
  'butterfly-lace': [
    ['thenu-design-red-gown-blue-butterfly-lace-butterfly', 'thenu-design-red-gown-blue-butterfly-lace-stone-arch', 'thenu-design-red-gown-blue-butterfly-lace-profile', 'thenu-design-red-gown-blue-butterfly-lace-back-view'],
    ['thenu-design-red-gown-blue-butterfly-lace-frozen-flower', 'thenu-design-red-gown-blue-butterfly-lace-granite-steps', 'thenu-design-red-gown-blue-butterfly-lace-steps-smiling', 'thenu-design-red-gown-blue-butterfly-lace-wind'],
  ],
  painted: [
    ['thenu-design-gold-organza-skirt-ruffled-top', 'thenu-design-mint-gown-gold-painted-ruffle', 'thenu-design-painted-wrap-top-coral-cape', 'thenu-design-yellow-painted-dress-terracotta-cape'],
    ['thenu-design-green-pleated-gown-painted-train', 'thenu-design-olive-and-mint-painted-gowns-duo', 'thenu-design-white-dress-painted-ruffle-green-bow', 'thenu-design-cream-painted-tunic-burgundy-skirt'],
    ['thenu-design-green-crop-top-gold-painted-panel', 'thenu-design-plum-waistcoat-painted-trousers', 'thenu-design-painted-menswear-trio', 'thenu-design-red-corset-grey-painted-train'],
    ['thenu-design-painted-top-pink-skirt-coral-cape', 'thenu-design-olive-dress-flower-painted-collar', 'thenu-design-turquoise-ruffle-back-gown', 'thenu-design-white-dress-drawn-puff-sleeve'],
  ],
  bridal: [
    ['thenu-design-white-lace-bridal-look-horse', 'thenu-design-white-lace-bridal-look-side-view', 'thenu-design-white-lace-bridal-look-field'],
    ['thenu-design-white-lace-bridal-look-horse-portrait', 'thenu-design-white-lace-bridal-look-gold-jewellery', 'thenu-design-white-lace-bridal-look-detail'],
    ['thenu-design-white-lace-bridal-look-landscape', 'thenu-design-ivory-bridal-gown-red-barn', 'thenu-design-ivory-bridal-gown-train-horse'],
    ['thenu-design-black-tunic-music-video-look', 'thenu-design-black-tunic-textured-collar-guitar', 'thenu-design-black-tunic-wide-trousers-field'],
  ],
};

/** Photos of an album in layout order, or of a collection in the order listed above. */
export function collection(name: Collection): Photo[] {
  const album = ALBUMS[name];
  if (album) return album.flat().map(photo);
  const order = Object.keys(INFO);
  return all
    .filter((p) => p.collection === name)
    .sort((a, b) => order.indexOf(a.key) - order.indexOf(b.key));
}

/** Widths every photo is encoded at. Keeping one shared list means a size used on
 *  several pages is only encoded once, which keeps builds fast. */
export const WIDTHS = [480, 800, 1200, 1600, 2400];

const QUALITY = { avif: 60, webp: 78 } as const;

/** One encoded size of a photo. Same arguments → same file, reused across pages. */
export function variant(p: Photo, width: number, format: 'avif' | 'webp', quality: number = QUALITY[format]) {
  return getImage({ src: p.src, width: Math.min(width, p.src.width), format, quality });
}

/** Large WebP used by the portfolio lightbox and the gallery structured data. Only loaded when
 *  someone enlarges a photo, so it is encoded at a higher quality than the grid. */
export function large(p: Photo) {
  return variant(p, p.src.width > p.src.height ? 2400 : 1600, 'webp', 90);
}

/** Main portrait of Thenu, also used in her Person structured data. */
export const PORTRAIT = 'thenu-fashion-designer-tampere-portrait';

export interface Photographer {
  name: string;
  instagram?: string;
  instagramHandle?: string;
  facebook?: string;
  facebookName?: string;
}

/** Photographer credit per collection. Collections without an entry show no credit. */
const DULKITH: Photographer = {
  name: 'Dulkith Hettiarachchi',
  instagram: 'https://www.instagram.com/dulkith_h/',
  instagramHandle: '@dulkith_h',
  facebook: 'https://www.facebook.com/Avendalevisuals',
  facebookName: 'Avendale Visuals',
};

/** Make-up artist credit per collection (shown under the photographer credit). */
export const MAKEUP: Partial<Record<Collection, { name: string }>> = {
  'collection-2026': { name: 'Shanali Subasinghe' },
};

export const CREDITS: Partial<Record<Collection, Photographer>> = {
  'collection-2026': DULKITH,
  'summer-2025': DULKITH,
  forest: { name: 'Tharinda Hettiarachchi' }, // from the camera files
  bridal: { name: 'Oshada Jay' }, // from the signature on the photos
};

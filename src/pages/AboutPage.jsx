import ProsePage, { ProseSection } from '../components/layout/ProsePage'

// Kept short on purpose: what the poll is and where the data comes from, as
// plain paragraphs with no section headings.

// Placeholder until the cinemacanon domain and its forwarding address exist.
const CONTACT_EMAIL = 'hello@cinemacanon.com'
export default function AboutPage() {
  return (
    <ProsePage title="About">
      <ProseSection id="about">
        <p>
          Sight &amp; Sound is a prominent film magazine, published by the British Film Institute
          since the 1930s. In 1952 it asked a group of critics to name the ten best films ever
          made, and it has repeated the question every ten years since. Today the Sight &amp; Sound
          Greatest Films of All Time poll is widely regarded as the most influential poll of its
          kind.
        </p>
        <p>
          The voters are selected by the BFI and are mostly film critics, journalists,
          programmers, archivists and academics. Each submits a ballot of ten films, unranked.
          Every film on a ballot gets one vote, and the results are sorted by number of votes. The
          voter pool has grown from fewer than 100 participants in 1952 to more than 1,600 in
          2022.
        </p>
        <p>
          Sight &amp; Sound has published the ballots from every poll, but never in one place. I
          transcribed them by hand into a single spreadsheet, using the magazine's digital archive
          for the early polls, the Internet Archive for 2012, and a scraped copy of the BFI website
          for 2022. I standardized every film across seventy years of ballots and gave each one a
          single title, its countries of origin and its genres.
        </p>
      </ProseSection>

      <ProseSection id="acknowledgements">
        <p>
          Film posters, images and synopses come from The Movie Database (TMDB). Additional film
          stills come from MUBI. Cinema Canon is an independent project and is not affiliated with
          Sight &amp; Sound or the British Film Institute.
        </p>
        {/* TMDB's terms require this notice and their logo wherever their data is used. */}
        <p className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
          <a href="https://www.themoviedb.org" target="_blank" rel="noopener noreferrer">
            <img src="/images/tmdb-logo.svg" alt="The Movie Database (TMDB)" className="h-3" />
          </a>
          This product uses the TMDB API but is not endorsed or certified by TMDB.
        </p>
      </ProseSection>

      <ProseSection id="contact">
        <p>
          Questions, corrections, suggestions, or anything else: I'd love to hear from you at{' '}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-bold text-black underline underline-offset-4 hover:no-underline"
          >
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </ProseSection>
    </ProsePage>
  )
}

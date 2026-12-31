---
title: "ElevenLabs vs Azure Speech vs Google Cloud Text-to-Speech: Pronunciation Controls"
description: "Compare pronunciation controls for company names and stock tickers. See how to spell ALL, distinguish Allstate securities and keep ordinary words intact."
date: "2026-12-31"
reviewedDate: "2026-12-31"
reviewedLabel: "December 31, 2026"
category: "Vendor Comparisons"
slug: "elevenlabs-vs-azure-vs-google-cloud-text-to-speech-pronunciation"
answer: "Shortlist ElevenLabs for versioned pronunciation dictionaries, Azure Speech for a shared lexicon with local spelling instructions, or Google Cloud Text-to-Speech for a live feed that needs phrase overrides with Chirp 3 HD. For financial narration, identify the security before choosing how to say its symbol. A dictionary alone cannot tell the ticker ALL from the first word of an uppercase headline."
ctaTitle: "Discuss your financial narration requirements"
ctaText: "Share your target languages, preferred voices and a few company names or tickers that listeners need to recognize."
ctaLabel: "Share your requirements"
ctaUrl: "/submit-requirement?source=blog-shortlist&article=elevenlabs-vs-azure-vs-google-cloud-text-to-speech-pronunciation"
ctaSecondaryLabel: "Compare investor notification preferences"
ctaSecondaryUrl: "/blog/courier-vs-novu-vs-knock-investor-notification-preferences"
comparisonItems: "ElevenLabs|Azure Speech|Google Cloud Text-to-Speech"
faq1q: "Should a financial narrator spell every ticker?"
faq1a: "Spell the symbol when listeners need to look it up. In a longer account update, give the company and security name first. Repeat the symbol only when it helps distinguish a holding."
faq2q: "Can ElevenLabs Multilingual v2 use a phoneme dictionary?"
faq2a: "Use alias entries for Multilingual v2. ElevenLabs lists dictionary phoneme support for Eleven v4, Eleven v4 Turbo, Flash v2 and Eleven v3. A model outside that list can skip the phoneme rule and still return audio."
faq3q: "Why does Azure Speech still use yesterday’s pronunciation?"
faq3a: "Azure caches a custom lexicon by URI for up to 15 minutes. Check which URI the request used, whether the case matched and whether an alias took priority over a phoneme for the same spelling."
faq4q: "Can I use SSML in a Google Chirp 3 HD streaming request?"
faq4a: "No. Use text or supported markup with custom pronunciations for bidirectional streaming. For synchronous SSML, put the correction in the script and omit the custom pronunciation field."
faq5q: "How do I keep an uppercase headline from triggering a ticker rule?"
faq5a: "Mark symbols using the security record before formatting the headline. Apply spelling instructions only to those marked occurrences. Include an uppercase sentence without a ticker in the listening test."
faq6q: "Who should approve the pronunciation of a new company name?"
faq6a: "Have an editor check how the company introduces itself in an investor presentation or earnings call. Keep the recording and timestamp with the approved reading, then have a speaker of the target language review it in context."
image: "/assets/blog-thumbnails/elevenlabs-vs-azure-vs-google-cloud-text-to-speech-pronunciation-creative-20261231.webp"
imageAlt: "FluidRWA: ElevenLabs vs Azure Speech vs Google Cloud Text-to-Speech: Pronunciation Controls. A paper ribbon curls from a terracotta mouth toward a microphone."
socialImage: "/assets/social/elevenlabs-vs-azure-vs-google-cloud-text-to-speech-pronunciation-creative-20261231.jpg"
imageLocked: "true"
socialImageLocked: "true"
readerFirst: "true"
readerImage: "true"
sourceReferences: "https://www.sec.gov/Archives/edgar/data/899051/000089905126000031/all-20251231.htm|https://elevenlabs.io/docs/eleven-api/guides/how-to/text-to-speech/pronunciation-dictionaries|https://elevenlabs.io/docs/overview/capabilities/text-to-speech/best-practices|https://elevenlabs.io/docs/api-reference/text-to-speech/convert|https://learn.microsoft.com/en-us/azure/ai-services/speech-service/speech-synthesis-markup-pronunciation|https://learn.microsoft.com/en-us/azure/ai-services/speech-service/high-definition-voices|https://docs.cloud.google.com/text-to-speech/docs/ssml|https://docs.cloud.google.com/text-to-speech/docs/chirp3-hd|https://docs.cloud.google.com/text-to-speech/docs/reference/rest/v1/SynthesisInput"
---

“ALL positions closed higher.”

Did every holding rise, or did the speaker just introduce Allstate by its ticker? On a portfolio screen, a column heading and a link to a quote can settle the question. A listener walking to work gets neither.

Now put this line in front of a prospective narration supplier: “ALL was the last of all the stocks on our list.” Ask for the first word as three letters and the second “all” as an ordinary word. Then send the same sentence in capitals, exactly as it might arrive from a headline feed.

The second version tells you who has to do the editing. A case-sensitive rule can distinguish `ALL` from `all`. Once both look alike, somebody has to tell the voice which one belongs to the stock table.

## ElevenLabs vs Azure Speech vs Google Cloud Text-to-Speech for financial narration

For a recorded market close, I would start with Azure Speech if the editor needs to spell a symbol once and draw company names from a shared file. For several shows that must use the same approved edition of a name list, ElevenLabs makes the edition easy to specify. For a watchlist that starts speaking while the rest of the script is still arriving, Google’s Chirp 3 HD deserves a separate streaming trial.

| Provider | What the editor can control | What to ask the supplier to demonstrate |
| --- | --- | --- |
| ElevenLabs | Attach specific versions of up to three pronunciation dictionaries to a speech request | Restore yesterday’s name rule without changing the script or the voice |
| Azure Speech | Spell a single occurrence and reference a custom lexicon from the script | Switch from a standard neural voice to the proposed HD voice and keep the company correction |
| Google Cloud Text-to-Speech | Mark individual words in a recorded script or supply a phrase list with Chirp 3 HD text | Read the same ticker twice in a live update, once as letters and once as a word |

Ask for the model identifier, voice name, language and method used to produce each sample. A bidder can give an excellent demonstration of a pronunciation control that your chosen voice cannot use.

## What should an investor hear for ALL PR H?

The cover of Allstate’s 2025 Form 10-K lists common stock under `ALL`. It also lists `ALL PR H` for depositary shares, each representing a one-thousandth interest in a share of Series H preferred stock. Both rows belong to The Allstate Corporation. A rule that turns both symbols into “Allstate” loses the one fact an investor with both holdings needs.

Consider this illustrative watchlist. The quantities are fictional. The symbols and security descriptions come from the filing.

| Displayed entry | Quantity | Reading for an account summary |
| --- | ---: | --- |
| ALL | 40 | Forty shares of Allstate common stock |
| ALL PR H | 25 | Twenty-five Allstate depositary shares linked to Series H preferred stock |
| ALL POSITIONS | 2 | Two positions in all |

For a short portfolio briefing, join those readings into a sentence: “You hold forty shares of Allstate common stock and twenty-five Allstate depositary shares linked to Series H preferred stock.” A listener can now assign each quantity to the right line. Reading “forty Allstate and twenty-five Allstate” with beautiful diction would still fail.

For someone trying to find the second row on a statement, add a second sentence: “The symbol on this statement is A L L, space, P R, space, H.” Here the spaces earn their place in the audio. They tell the listener how to reconstruct the printed label. Use the symbol on the actual statement for this exercise, since the filing establishes what Allstate printed, not what every broker displays.

Keep the two quantities separate. The one-thousandth describes an interest in a preferred share. It says nothing about a conversion into common shares. An editor who shortens the second line to “twenty-five preferred shares” has changed the unit before the voice gets a chance to read it.

There are three decisions in that brief. The account system identifies the holding. The editor decides whether the listener needs its name, its symbol or both. The speech service handles the sounds. Give a vendor the finished reading and the original rows, then ask which decisions its quote assumes your staff will make.

## ElevenLabs: can the morning desk reuse the evening correction?

Suppose an editor hears an issuer’s chief executive stress the second syllable of a company name during an earnings call. The evening brief needs a correction, and the morning team produces a separate watchlist from the same research. Who has to remember to make the change twice?

ElevenLabs lets a synthesis request identify a dictionary and its version through `pronunciation_dictionary_locators`. The service applies up to three locators in order. A desk could reserve one for issuer names, one for the local edition and one for a particular program. Keep the identifiers with each recording so a producer can find the exact rules used on air.

An **alias** supplies replacement wording. For example, an editor could map “The Allstate Corporation” to “Allstate” for a short recap while retaining the legal name in the written copy. A **phoneme** rule specifies sounds, useful when a name is already written correctly but the voice puts the stress in the wrong place.

ElevenLabs lists dictionary phonemes for `eleven_v4`, `eleven_v4_turbo`, `eleven_flash_v2` and `eleven_v3`. Its API guide directs users who need non-English dictionary phonemes to v4 or v4 Turbo. Other models skip phoneme entries and fall back to their usual reading. For Multilingual v2, prepare an alias. A successful audio response alone gives the editor no assurance that the correction took effect.

For a late change on Eleven v4, the editor can put International Phonetic Alphabet (IPA) text between forward slashes in the script. Take a fictional issuer called Vela whose founders say “VEE-luh.” A producer could try “Shares of /ˈviːlə/ rose” and compare it with “Shares of Vela rose.” Listen for both the long first vowel and the unstressed ending. Keep “Vela” in the transcript so an investor can search for the company.

ElevenLabs documents the XML-style inline phoneme tag for Flash v2. Keep that distinction on the producer’s correction sheet. Moving the Vela sentence to Flash v2 calls for changing how the pronunciation is written, even though the approved sounds stay the same.

For the handover, have the morning producer request the old dictionary version and then the corrected one. Keep the voice and sentence fixed. Check the name in “shares of Allstate” and “Allstate’s results,” including the possessive ending. ElevenLabs documents case-sensitive matching and uses the first matching replacement in a dictionary. Look for an earlier entry before spending another hour adjusting the vowel.

## Azure Speech: which corrections survive a voice change?

Azure’s Speech Synthesis Markup Language (SSML) gives the script editor a direct way to mark the first occurrence of a ticker. For a US English voice such as `en-US-JennyNeural`, the sentence inside the voice element could read:

`<say-as interpret-as="characters">ALL</say-as> was the last of all the stocks on our list.`

Only the symbol receives the instruction to spell out letters. The same markup works as an editorial instruction even when the rest of the line arrives in capitals. For an account summary, use `<sub alias="Allstate common stock">ALL</sub>` at that location instead. The visible symbol stays inside the tag.

For recurring names, Azure can read a custom pronunciation lexicon from a URI in the SSML. Its pronunciation guide sets a 100 KB maximum per file and allows multiple files. Entries are case sensitive. If an alias and a phoneme share the same spelling in an entry, the alias takes priority. A producer trying to fix an issuer’s stress should check whether a written substitution is already winning.

The choice of HD voice changes what belongs in that file. Microsoft lists `<say-as>` and `<sub>` for both **DragonHD** and **Dragon HD Omni**. Both support only aliases in a custom lexicon. DragonHD also accepts an inline `<phoneme>` element. Dragon HD Omni does not.

That distinction can change the amount of work behind a daily brief. With DragonHD, a script generator can insert an approved phonetic reading wherever the issuer occurs. For Omni, ask the editor to demonstrate an acceptable alias before committing to the voice. If the approved sound depends on a phonetic instruction, keep a voice that accepts it on the shortlist.

Try a correction five minutes before the close. Azure uses the lexicon URI as its cache key and can take up to 15 minutes to pick up changed contents at the same address. Put the revision in a new filename, point the new script at it and listen to the affected line. Keep the old address available for a rollback. Overwriting one file makes it hard to explain why two producers heard different versions of the name.

## Google Cloud Text-to-Speech: will the live watchlist match the recording?

For a finished recording, Google lists full SSML support for Standard, WaveNet and Neural2 voices. Use `<say-as interpret-as="characters">ALL</say-as>` for the ticker or `<sub alias="Allstate">ALL</sub>` for the issuer. Google’s inline `<phoneme>` applies to one word at a time. For a two-word company name, mark the word that needs help and listen to the stress across the whole name.

Chirp 3 HD supports a subset of SSML in synchronous synthesis, including those three elements. Its bidirectional streaming method does not accept SSML. Gemini-TTS does not accept SSML input either. A desk moving a recorded script to a live product needs to decide where the spelling instructions will go before choosing the new voice.

For US English Chirp 3 HD, one option is to send text with `custom_pronunciations`. Google shows this for both synchronous and streaming requests. The field works with text or Google’s markup input. Combining it with SSML on Chirp 3 HD returns `INVALID_ARGUMENT`. Choose one way to supply the corrections for that request.

Google documents a useful trick for a word with two readings. Give one occurrence a distinct label in the speech input and match that exact label in the pronunciation list. For the uppercase headline, the private script could read `[ALL] WAS THE LAST OF ALL THE STOCKS ON OUR LIST.` Supply the approved phonetic reading for `[ALL]` alone. Keep the brackets out of the displayed headline.

In US English, a matching phrase needs a boundary on both sides. Try `[ALL],` and `[ALL]2` in separate requests. The comma supplies a boundary. The adjacent digit prevents the match. That difference matters when a feed appends a footnote number to a symbol. Strip the footnote from the speech input or give it its own words before sending the sentence.

Have the live producer show what happens if the match fails. For a ticker that must be recoverable by ear, the safer fallback may be to expand the verified security name in ordinary text and leave the symbol on screen.

## What would make you reject a voice?

Give listeners the two Allstate lines without showing them the table. Ask them to write down the quantity of common shares, the quantity of depositary shares and the series letter. Then play the lookup sentence and ask them to type the symbol into a blank field. A listener who gets the holding right but mistypes the spaces has identified a problem specific to the lookup feature.

Reverse the order of the holdings and change just one quantity. This time, ask which position changed. That catches a surprisingly easy shortcut in a listening exercise: remembering that the first number always goes with common stock. Use the same approach for a [stock split notice](/blog/what-happens-to-tokenized-stocks-after-a-stock-split), where a listener needs to remember which unit doubled and which price fell.

Finally, ask a producer to correct one unfamiliar company name while the rest of the brief stays approved. Record how many clips need another listen, who can authorize the change and how soon the corrected reading reaches the next edition. For teams that also produce [multilingual investor videos](/blog/synthesia-alternatives-web3-video-teams), include the translated introduction. A local presenter may use a different spoken form of the same issuer’s name.

I would choose **ElevenLabs** for a desk whose producers need to retrieve an approved dictionary version across several programs. I would choose **Azure Speech** for a recorded brief built around precise, local instructions, especially when the same symbol plays two roles in a sentence. I would take **Google Chirp 3 HD** into a live watchlist trial when the application can mark each symbol before streaming the text.

For the final buying decision, hand the recording to someone who has never seen the portfolio. Ask, “Which holding has twenty-five units, and what would you type to find it?” The answer tells you whether the pronunciation controls did their job.

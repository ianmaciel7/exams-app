ExamTopics-style numbered pagination for the question list: Anterior, page numbers and Próxima. Up to 7 pages show every number; beyond that it shows the first, last and the pages around the current one with an ellipsis.

The current page is an ink pill with `aria-current="page"`; the arrows disable at the ends. Under 520px the Anterior/Próxima words hide and only the arrows remain. Place one at the top and one at the bottom of the list. Changing page scrolls to the top and plays `.ex-page-in` on the list (`ex-dur-slow`, `ex-ease-out`).

Preview: `components/Pagination/preview.html`.

import { render } from '@testing-library/react';
import { ExperienceProvider, useExperience } from '../context/ExperienceContext';

function ChapterProbe() {
  return <output data-testid="chapter">{useExperience().chapter}</output>;
}

// Renders a chapter inside the real navigation state, plus a probe showing the current chapter index.
export function renderChapter(ui) {
  return render(
    <ExperienceProvider total={7}>
      {ui}
      <ChapterProbe />
    </ExperienceProvider>,
  );
}

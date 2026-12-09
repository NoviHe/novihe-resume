import { resumeData } from '../data/resumeData';

export const Footer = () => (
  <footer>
    <div className="container-prose">
      <p className="my-0 py-5 text-center text-sm leading-normal">
        2020-PRESENT &copy; {resumeData.profile.name}
      </p>
    </div>
  </footer>
);

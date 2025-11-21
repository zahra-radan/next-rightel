
import BoardMembers from '../componentes/BoardMembers/BoardMembers';
import AboutContent from '../componentes/AboutContent/AboutContent';

export default function AboutMe() {
  return (
    <main className="min-h-screen bg-gray-50">
      <AboutContent/>
      <BoardMembers/>
    </main>
  );
}
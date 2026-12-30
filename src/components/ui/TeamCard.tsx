import { Link } from 'react-router-dom';
import type { TeamMember } from '@/data/site';

export function TeamCard({ member, large = false }: { member: TeamMember; large?: boolean }) {
  return (
    <Link
      to={`/equipe/${member.num}`}
      className="group relative block h-full overflow-hidden rounded-[26px] bg-[#183C78] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B00]"
    >
      <img
        src={member.image}
        alt={`Portrait de ${member.name}`}
        loading="lazy"
        className={`w-full object-cover object-[50%_12%] transition-transform duration-700 ease-ibms group-hover:scale-[1.03] ${large ? 'aspect-[4/4.5]' : 'aspect-[4/4.6]'}`}
      />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071432]/95 via-[#071432]/80 to-transparent px-6 pb-6 pt-24 text-white">
        <h3 className="text-2xl font-extrabold leading-tight">{member.name}</h3>
        <p className="mt-1 text-[15px] leading-snug text-[#dce8f6]">{member.role}</p>
      </div>
    </Link>
  );
}

/** Deux grands portraits, puis trois. */
export function TeamGrid({ members }: { members: TeamMember[] }) {
  return (
    <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
      {members.map((member, index) => (
        <li key={member.num} className={index < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}>
          <TeamCard member={member} large={index < 2} />
        </li>
      ))}
    </ul>
  );
}

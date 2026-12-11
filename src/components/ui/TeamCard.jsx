import { FaLinkedin, FaInstagram, FaFacebook } from "react-icons/fa";
import Badge from "./Badge";

export default function TeamCard({ member }) {
  return (
    <div
      className="
      group relative flex flex-col items-center text-center
      bg-white border border-[#E2E8F0] rounded-2xl p-6
      w-[320px] flex-shrink-0
      transition-all duration-500
      hover:shadow-xl hover:border-[#44BFE7]/20 hover:-translate-y-2
    "
    >
      {/* Avatar */}
      <div
        className="
        relative w-24 h-24 rounded-2xl overflow-hidden
        bg-gradient-to-br from-[#44BFE7]/10 to-[#F28C38]/10
        flex-shrink-0 transition-transform duration-500
        group-hover:scale-105
      "
      >
        {member.photo ? (
          <img
            src={member.photo}
            alt={member.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-[#44BFE7] font-extrabold text-3xl">
              {member.name.charAt(0)}
            </span>
          </div>
        )}

        {/* CEO badge */}
        {member.isFounder && (
          <div className="absolute top-1 right-1 bg-[#F28C38] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full shadow-[#F28C38]/20">
            CEO
          </div>
        )}
      </div>

      {/* Name */}
      <h3 className="mt-4 font-extrabold text-[#0A1628] text-lg">
        {member.name}
      </h3>

      {/* Role */}
      <p className="text-[#44BFE7] font-medium text-sm mt-1">
        {member.mainRole}
      </p>

      {/* Badges */}
      <div className="flex flex-wrap gap-1.5 mt-3 justify-center">
        {member.roles.map((role) => (
          <Badge key={role} label={role} />
        ))}
      </div>

      {/* Socials */}
      <div className="flex gap-4 mt-4">
        {member.socials.linkedin && (
          <a
            href={member.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-[#64748B] hover:text-[#44BFE7] transition-all duration-300 hover:scale-110"
          >
            <FaLinkedin size={18} />
          </a>
        )}

        {member.socials.instagram && (
          <a
            href={member.socials.instagram}
            target="_blank"
            rel="noreferrer"
            className="text-[#64748B] hover:text-[#F28C38] transition-all duration-300 hover:scale-110"
          >
            <FaInstagram size={18} />
          </a>
        )}

        {member.socials.facebook && (
          <a
            href={member.socials.facebook}
            target="_blank"
            rel="noreferrer"
            className="text-[#64748B] hover:text-[#44BFE7] transition-all duration-300 hover:scale-110"
          >
            <FaFacebook size={18} />
          </a>
        )}
      </div>

      {/* Hover glow */}
      <div
        className="
        absolute inset-0 rounded-2xl opacity-0
        group-hover:opacity-100 transition-opacity duration-500
        pointer-events-none border border-[#44BFE7]/20
      "
      />
    </div>
  );
}

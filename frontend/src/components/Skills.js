import React, { useEffect, useState } from "react";
import { getSkills, addSkill } from "../api";

export default function Skills() {
  const [skills, setSkills] = useState([]);
  const [skillName, setSkillName] = useState("");

  useEffect(() => { loadSkills(); }, []);

  const loadSkills = async () => {
    const res = await getSkills();
    setSkills(res);
  };

  const handleAdd = async () => {
    if(!skillName) return;
    await addSkill({ skill_name: skillName });
    setSkillName("");
    loadSkills();
  };

  return (
    <div className="container mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-4 text-indigo-600">Skills</h2>
      <div className="flex gap-2 mb-6">
        <input className="border p-2 rounded flex-1" placeholder="Add new skill" value={skillName} onChange={(e) => setSkillName(e.target.value)} />
        <button className="bg-indigo-600 text-white px-4 rounded hover:bg-indigo-500 transition" onClick={handleAdd}>Add</button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {skills.map((s) => (
          <div key={s.skill_id} className="p-4 bg-white shadow-md rounded hover:shadow-lg transition text-center">
            {s.skill_name}
          </div>
        ))}
      </div>
    </div>
  );
}

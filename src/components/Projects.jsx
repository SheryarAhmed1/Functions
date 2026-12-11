import React, { useState } from "react";
import { Pencil, Plus, Trash2, X } from "lucide-react";

const Projects = () => {

    // Counter State
    const [count, setCount] = useState(0);

    // Skills State
    const [skills, setSkills] = useState([
        "HTML",
        "CSS",
        "Javascript",
        "Git"
    ]);

    // Input States
    const [newSkill, setNewSkill] = useState("");
    const [showInput, setShowInput] = useState(false);

    // Suggested Skills
    const suggestedSkills = [
        "React",
        "Node.js",
        "PHP",
        "Laravel",
   
    ];

    // Counter Functions
    function increase() {
        setCount(prev => prev + 1);
    }

    function decrease() {
        setCount(prev => Math.max(0, prev - 1));
    }

    function addFive() {
        setCount(prev => prev + 5);
    }

    function reset() {
        setCount(0);
    }

    // Add Skill Function
    function addSkill() {
        const skill = newSkill.trim();

        if (skill === "") return;

        setSkills(prev => {
            const alreadyExists = prev.some(
                item => item.toLowerCase() === skill.toLowerCase()
            );

            if (alreadyExists) return prev;

            return [...prev, skill];
        });

        setNewSkill("");
        setShowInput(false);
    }

    // Remove Skill Function
    function removeSkill(skillToRemove) {
        setSkills(prev =>
            prev.filter(skill => skill !== skillToRemove)
        );
    }

    // Add Suggested Skill
    function addSuggestedSkill(skill) {
        setSkills(prev => {
            const alreadyExists = prev.some(
                item => item.toLowerCase() === skill.toLowerCase()
            );

            if (alreadyExists) return prev;

            return [...prev, skill];
        });
    }

    return (
        <div className="p-6 space-y-8">

            {/* Counter Section */}
            <section className="bg-white p-6 rounded-xl shadow-md">

                <h2 className="text-xl font-bold mb-4">
                    Counter App
                </h2>

                <h1 className="text-4xl font-bold mb-5">
                    {count}
                </h1>

                <div className="flex flex-wrap gap-3">

                    <button
                        onClick={increase}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                    >
                        Increase
                    </button>

                    <button
                        onClick={decrease}
                        className="bg-red-500 text-white px-4 py-2 rounded-lg"
                    >
                        Decrease
                    </button>

                    <button
                        onClick={addFive}
                        className="bg-green-600 text-white px-4 py-2 rounded-lg"
                    >
                        +5
                    </button>

                    <button
                        onClick={reset}
                        className="bg-gray-700 text-white px-4 py-2 rounded-lg"
                    >
                        Reset
                    </button>

                </div>
            </section>


            {/* Skills Section */}
            <section className="bg-white p-6 rounded-xl shadow-md">

                <div className="flex justify-between items-center mb-5">

                    <div>
                        <h2 className="text-xl font-bold">
                            My Skills
                        </h2>

                        <p className="text-gray-500 text-sm">
                            Total Skills: {skills.length}
                        </p>
                    </div>

                    <button
                        onClick={() => setShowInput(true)}
                        className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg"
                    >
                        <Plus size={18} />
                        Add Skill
                    </button>

                </div>


                {/* Add Skill Input */}
                {showInput && (
                    <div className="flex flex-wrap gap-2 mb-5">

                        <input
                            type="text"
                            value={newSkill}
                            onChange={(e) => setNewSkill(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") addSkill();
                            }}
                            placeholder="Enter your skill"
                            className="border border-gray-300 rounded-lg px-4 py-2 flex-1 outline-none"
                        />

                        <button
                            onClick={addSkill}
                            className="bg-green-600 text-white px-4 py-2 rounded-lg"
                        >
                            Save
                        </button>

                        <button
                            onClick={() => {
                                setShowInput(false);
                                setNewSkill("");
                            }}
                            className="bg-gray-200 px-3 py-2 rounded-lg"
                        >
                            <X size={18} />
                        </button>

                    </div>
                )}


                {/* Skills List */}
                <div className="flex flex-wrap gap-3">

                    {skills.map((skill) => (

                        <div
                            key={skill}
                            className="flex items-center gap-3 bg-gray-100 px-4 py-2 rounded-lg"
                        >

                            <span className="font-medium">
                                {skill}
                            </span>

                            <button
                                onClick={() => removeSkill(skill)}
                                className="text-red-500 hover:text-red-700"
                                title={`Remove ${skill}`}
                            >
                                <Trash2 size={16} />
                            </button>

                        </div>

                    ))}

                    {skills.length === 0 && (
                        <p className="text-gray-500">
                            No skills added yet.
                        </p>
                    )}

                </div>


                {/* Suggested Skills */}
                <div className="mt-6">

                    <h3 className="font-semibold mb-3">
                        Suggested Skills
                    </h3>

                    <div className="flex flex-wrap gap-2">

                        {suggestedSkills.map((skill) => (

                            <button
                                key={skill}
                                onClick={() => addSuggestedSkill(skill)}
                                disabled={skills.some(
                                    item => item.toLowerCase() === skill.toLowerCase()
                                )}
                                className="flex items-center gap-2 border border-gray-300 px-3 py-2 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                                <Plus size={15} />
                                {skill}
                            </button>

                        ))}

                    </div>

                </div>

            </section>

        </div>
    );
};

export default Projects;

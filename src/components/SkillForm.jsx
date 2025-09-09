import React, { useState, useRef, useEffect } from "react";
import { Plus, X, Zap, ChevronDown, Star } from "lucide-react";

export default function SkillForm({ formData, setFormData }) {
  const [currentSkill, setCurrentSkill] = useState("");
  const [currentRating, setCurrentRating] = useState(1);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef(null);
  const virtualScrollRef = useRef(null);

  const preloadedSkills = [
    "JavaScript", "Java", "Python", "React", "Angular", "Vue.js", "Node.js", 
    "Express.js", "MongoDB", "PostgreSQL", "MySQL", "HTML", "CSS", "SCSS", 
    "TypeScript", "C++", "C#", "PHP", "Ruby", "Go", "Rust", "Swift", "Kotlin",
    "Flutter", "React Native", "Docker", "Kubernetes", "AWS", "Azure", "GCP",
    "Jenkins", "Git", "GitHub", "GitLab", "Jira", "Confluence", "Slack",
    "Figma", "Adobe XD", "Photoshop", "Illustrator", "Bootstrap", "Tailwind CSS",
    "Material-UI", "Ant Design", "Redux", "MobX", "Webpack", "Vite", "Babel",
    "Jest", "Cypress", "Selenium", "Postman", "Insomnia", "GraphQL", "REST API",
    "Microservices", "Agile", "Scrum", "Kanban", "DevOps", "CI/CD", "Linux",
    "Windows Server", "macOS", "Ubuntu", "CentOS", "Nginx", "Apache", "Redis",
    "Elasticsearch", "RabbitMQ", "Kafka", "TensorFlow", "PyTorch", "Machine Learning",
    "Deep Learning", "Data Science", "Pandas", "NumPy", "Matplotlib", "Seaborn",
    "Power BI", "Tableau", "Excel", "Google Analytics", "SEO", "SEM", "Social Media Marketing"
  ];

  const filteredSkills = preloadedSkills.filter(skill =>
    skill.toLowerCase().includes(searchTerm.toLowerCase()) &&
    !formData.skills.some(existingSkill => existingSkill.skill === skill)
  );

  const ITEM_HEIGHT = 40;
  const VISIBLE_ITEMS = 8;
  const [scrollTop, setScrollTop] = useState(0);

  const startIndex = Math.floor(scrollTop / ITEM_HEIGHT);
  const endIndex = Math.min(startIndex + VISIBLE_ITEMS + 1, filteredSkills.length);
  const visibleSkills = filteredSkills.slice(startIndex, endIndex);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
        setSearchTerm("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSkillSelect = (skillName) => {
    setCurrentSkill(skillName);
    setIsDropdownOpen(false);
    setSearchTerm("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && currentSkill.trim()) {
      e.preventDefault();
      addCurrentSkill();
    }
  };

  const removeSkill = (indexToRemove) => {
    const updatedSkills = formData.skills.filter((_, index) => index !== indexToRemove);
    setFormData({ ...formData, skills: updatedSkills });
  };

  const addCurrentSkill = () => {
    if (currentSkill.trim() && !formData.skills.some(skill => skill.skill === currentSkill.trim())) {
      const newSkill = {
        skill: currentSkill.trim(),
        rating: currentRating
      };
      setFormData({
        ...formData,
        skills: [...formData.skills, newSkill]
      });
      setCurrentSkill("");
      setCurrentRating(1);
    }
  };

  const handleScroll = (e) => {
    setScrollTop(e.target.scrollTop);
  };

  const renderRatingStars = (rating, isInteractive = false, onChange = null) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => isInteractive && onChange && onChange(star)}
            disabled={!isInteractive}
            className={`${isInteractive ? 'cursor-pointer hover:scale-110' : 'cursor-default'} transition-transform duration-150`}
          >
            <Star
              className={`w-4 h-4 ${
                star <= rating
                  ? 'fill-yellow-400 text-yellow-400'
                  : 'text-gray-300'
              }`}
            />
          </button>
        ))}
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto p-8 bg-gradient-to-br from-slate-50 to-white rounded-2xl shadow-xl border border-slate-200">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-gradient-to-r from-[#1CB273] to-[#0A6C36] rounded-xl shadow-lg">
          <Zap className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
            Skills
          </h3>
          <p className="text-slate-500 text-sm">Select skills and rate your proficiency (1-5)</p>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 border border-slate-200 hover:border-[#1CB273] hover:shadow-lg transition-all duration-300 mb-6">
        {formData.skills.length > 0 && (
          <div className="flex flex-wrap gap-3 mb-6">
            {formData.skills.map((skillObj, index) => (
              <div
                key={index}
                className="group inline-flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-[#1CB273] to-[#0A6C36] text-white rounded-full text-sm font-medium shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 cursor-pointer"
              >
                <span>{skillObj.skill} | {skillObj.rating}🌟</span>
                <button
                  onClick={() => removeSkill(index)}
                  className="p-0.5 rounded-full hover:bg-white/20 transition-colors duration-200 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="space-y-4">
          <div className="relative" ref={dropdownRef}>
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={isDropdownOpen ? searchTerm : currentSkill}
                  onChange={(e) => {
                    if (isDropdownOpen) {
                      setSearchTerm(e.target.value);
                    } else {
                      setCurrentSkill(e.target.value);
                    }
                  }}
                  onFocus={() => {
                    setIsDropdownOpen(true);
                    setSearchTerm(currentSkill);
                  }}
                  onKeyDown={handleKeyDown}
                  className="w-full px-4 py-3 pr-10 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#1CB273] focus:border-transparent transition-all duration-200 placeholder-slate-400"
                  placeholder="Search and select a skill..."
                />
                <button
                  type="button"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <ChevronDown className={`w-5 h-5 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
              </div>
            </div>

            {isDropdownOpen && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-slate-200 rounded-lg shadow-xl z-50 max-h-80 overflow-hidden">
                <div
                  ref={virtualScrollRef}
                  className="overflow-auto"
                  style={{ height: `${Math.min(VISIBLE_ITEMS * ITEM_HEIGHT, filteredSkills.length * ITEM_HEIGHT)}px` }}
                  onScroll={handleScroll}
                >
                  <div style={{ height: `${filteredSkills.length * ITEM_HEIGHT}px`, position: 'relative' }}>
                    {visibleSkills.map((skill, index) => {
                      const actualIndex = startIndex + index;
                      return (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => handleSkillSelect(skill)}
                          className="absolute w-full px-4 py-2 text-left hover:bg-[#1CB273]/10 hover:text-[#0A6C36] transition-colors duration-150 border-b border-slate-100 last:border-b-0 cursor-pointer"
                          style={{
                            top: `${actualIndex * ITEM_HEIGHT}px`,
                            height: `${ITEM_HEIGHT}px`
                          }}
                        >
                          {skill}
                        </button>
                      );
                    })}
                  </div>
                </div>
                {filteredSkills.length === 0 && (
                  <div className="px-4 py-3 text-slate-500 text-center">
                    No skills found matching "{searchTerm}"
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-4">
            <label className="text-sm font-medium text-slate-700">
              Rating (1-5):
            </label>
            {renderRatingStars(currentRating, true, setCurrentRating)}
            <span className="text-sm text-slate-500">
              ({currentRating}/5)
            </span>
          </div>

          <button
            onClick={addCurrentSkill}
            disabled={!currentSkill.trim() || formData.skills.some(skill => skill.skill === currentSkill.trim())}
            className="w-full px-6 py-3 bg-gradient-to-r from-[#1CB273] to-[#0A6C36] hover:from-[#1CB273] hover:to-[#0A6C36] disabled:from-slate-300 disabled:to-slate-400 text-white font-medium rounded-lg shadow-lg hover:shadow-xl transform hover:scale-[1.02] disabled:hover:scale-100 cursor-pointer disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Skill with Rating
          </button>
        </div>

        <div className="mt-4 text-xs text-slate-500 flex items-center gap-4">
          <span>💡 Select a skill, rate your proficiency, then click Add</span>
          {formData.skills.length > 0 && (
            <span className="text-[#1CB273] font-medium">
              {formData.skills.length} skill{formData.skills.length !== 1 ? 's' : ''} added
            </span>
          )}
        </div>
      </div>

      {formData.skills.length === 0 && (
        <div className="text-center py-8">
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-slate-100 to-slate-200 rounded-full flex items-center justify-center">
            <Zap className="w-8 h-8 text-slate-400" />
          </div>
          <p className="text-slate-500 text-lg font-medium mb-2">No skills added yet</p>
          <p className="text-slate-400 text-sm">Select your first skill and rate your proficiency</p>
        </div>
      )}
    </div>
  );
}

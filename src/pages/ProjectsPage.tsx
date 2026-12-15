import { useState, useEffect, FormEvent } from 'react';
import { ProjectItem } from '../types';
import { initialProjectsData } from '../data/projectsData';
import { ShieldCheck, Filter, Plus, Trash2, X, Eye, Calendar, User, Wrench } from 'lucide-react';

export function ProjectsPage() {
  const [projects, setProjects] = useState<ProjectItem[]>(() => {
    const saved = localStorage.getItem('endurance_steel_projects');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return initialProjectsData;
  });

  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [adminMode, setAdminMode] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  // New project form state
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<ProjectItem['category']>('Storage Tanks');
  const [newImage, setNewImage] = useState('/public/assets/aistudio/IMG-20261215-WA0009_5f0cd702.jpg');
  const [newDesc, setNewDesc] = useState('');
  const [newClient, setNewClient] = useState('');
  const [newSpecs, setNewSpecs] = useState('');

  useEffect(() => {
    localStorage.setItem('endurance_steel_projects', JSON.stringify(projects));
  }, [projects]);

  const categories = ['All', 'Storage Tanks', 'Fuel Tankers', 'Steel Fabrication', 'Industrial Structures', 'Vehicle Bodies', 'Petroleum Infrastructure'];

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  const handleAddProject = (e: FormEvent) => {
    e.preventDefault();
    const specsArray = newSpecs ? newSpecs.split(',').map(s => s.trim()).filter(Boolean) : ['High-Tensile Steel', 'NMDPRA Standard'];
    const newProj: ProjectItem = {
      id: 'proj-' + Date.now(),
      title: newTitle,
      category: newCategory,
      image: newImage,
      description: newDesc,
      client: newClient || 'Client Project',
      completionDate: 'December 2026',
      specs: specsArray
    };

    const updated = [newProj, ...projects];
    setProjects(updated);
    setNewTitle('');
    setNewDesc('');
    setNewClient('');
    setNewSpecs('');
    setShowAddModal(false);
  };

  const handleDeleteProject = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this project from the gallery?')) {
      const updated = projects.filter(p => p.id !== id);
      setProjects(updated);
    }
  };

  return (
    <div className="bg-white text-gray-900 py-16">
      {/* Page Header */}
      <section className="bg-[#0b1d30] text-white py-16 mb-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#F28C28_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center space-x-2 bg-[#F28C28]/20 border border-[#F28C28]/40 px-4 py-1.5 rounded-full text-xs font-bold text-[#F28C28] tracking-wider uppercase">
            <ShieldCheck className="w-4 h-4" />
            <span>Verified Industrial Portfolio</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black font-['Montserrat'] uppercase tracking-tight">
            PROJECTS & OUR WORK
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-sm sm:text-base">
            Explore our visual gallery of completed fuel tankers, petroleum storage tanks, steel trusses, and industrial infrastructure.
          </p>

          <div className="pt-4 flex items-center justify-center space-x-4">
            <button
              onClick={() => setAdminMode(!adminMode)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                adminMode 
                  ? 'bg-red-600 text-white shadow-lg' 
                  : 'bg-white/10 hover:bg-white/20 text-white border border-white/30'
              }`}
            >
              {adminMode ? 'Exit Admin CMS' : '⚙️ Admin CMS Mode'}
            </button>
            {adminMode && (
              <button
                onClick={() => setShowAddModal(true)}
                className="bg-[#F28C28] hover:bg-orange-600 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-1 shadow-lg"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Project</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex items-center space-x-2 pb-2 overflow-x-auto no-scrollbar">
          <Filter className="w-4 h-4 text-[#F28C28] shrink-0 ml-1" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? 'bg-[#102A43] text-white shadow-md'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              onClick={() => setSelectedProject(proj)}
              className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-lg hover:shadow-2xl transition-all cursor-pointer group flex flex-col relative"
            >
              {adminMode && (
                <button
                  onClick={(e) => handleDeleteProject(proj.id, e)}
                  title="Delete Project"
                  className="absolute top-4 right-4 z-20 bg-red-600 hover:bg-red-700 text-white p-2 rounded-full shadow-lg transition-transform hover:scale-110"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}

              <div className="relative h-64 overflow-hidden">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute top-4 left-4 bg-[#F28C28] text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                  {proj.category}
                </div>
                <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md text-white px-3 py-1 rounded-lg text-xs font-semibold flex items-center space-x-1">
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Details</span>
                </div>
              </div>

              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-[#102A43] font-['Montserrat'] mb-2">
                    {proj.title}
                  </h3>
                  <p className="text-gray-600 text-xs leading-relaxed line-clamp-2">
                    {proj.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500 font-medium">
                  <span className="flex items-center gap-1"><User className="w-3.5 h-3.5 text-[#F28C28]" /> {proj.client || 'Client Project'}</span>
                  <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-[#F28C28]" /> {proj.completionDate || '2026'}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden border border-gray-100 relative">
            <div className="relative h-72 sm:h-80 bg-gray-900">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-4 bg-[#F28C28] text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                {selectedProject.category}
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6 max-h-[60vh] overflow-y-auto">
              <div className="space-y-2">
                <h3 className="text-2xl font-black text-[#102A43] font-['Montserrat']">
                  {selectedProject.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-xl border border-gray-100 text-xs">
                <div>
                  <span className="font-bold text-gray-500 uppercase block">Client / Location</span>
                  <span className="font-semibold text-gray-900 text-sm">{selectedProject.client || 'Verified Client'}</span>
                </div>
                <div>
                  <span className="font-bold text-gray-500 uppercase block">Completion Date</span>
                  <span className="font-semibold text-gray-900 text-sm">{selectedProject.completionDate || '2026'}</span>
                </div>
              </div>

              {selectedProject.specs && selectedProject.specs.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-[#102A43] uppercase tracking-wider">Project Specifications:</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.specs.map((spec, i) => (
                      <span key={i} className="bg-orange-50 text-[#F28C28] border border-orange-200 px-3 py-1 rounded-lg text-xs font-semibold">
                        ✓ {spec}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <button
                onClick={() => setSelectedProject(null)}
                className="w-full bg-[#102A43] hover:bg-blue-900 text-white font-bold py-3 rounded-xl shadow-md transition-all text-sm"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Project Modal (Admin CMS) */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-gray-100 relative">
            <div className="bg-[#102A43] text-white px-6 py-4 flex items-center justify-between">
              <h3 className="text-lg font-black font-['Montserrat']">Add New Project (Admin CMS)</h3>
              <button onClick={() => setShowAddModal(false)} className="text-white hover:text-gray-200">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddProject} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto text-sm">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Project Title *</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. 50,000L Underground Fuel Tank"
                  className="w-full px-3 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#F28C28] outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Category *</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as ProjectItem['category'])}
                  className="w-full px-3 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#F28C28] outline-none text-sm bg-white"
                >
                  {categories.filter(c => c !== 'All').map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Image Choice / Preset</label>
                <select
                  value={newImage}
                  onChange={(e) => setNewImage(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#F28C28] outline-none text-sm bg-white"
                >
                  <option value="/public/assets/aistudio/IMG-20261215-WA0009_5f0cd702.jpg">Truck Body Fabrication (WA0009)</option>
                  <option value="/public/assets/aistudio/IMG-20261215-WA0010_97254713.jpg">Nipco Gas Tank (WA0010)</option>
                  <option value="/public/assets/aistudio/IMG-20261215-WA0011_e9570732.jpg">Fuel Tanker Rear View (WA0011)</option>
                  <option value="/public/assets/aistudio/IMG-20261215-WA0012_bbf6f6cf.jpg">Nipco Gas Tank Build (WA0012)</option>
                  <option value="/public/assets/aistudio/IMG-20261215-WA0014_78b33542.jpg">Crane Steel Truss (WA0014)</option>
                  <option value="/public/assets/aistudio/IMG-20261215-WA0015_a3fa8d79.jpg">Beam Cutting Workshop (WA0015)</option>
                  <option value="/public/assets/aistudio/IMG-20261215-WA0016_ce5a9980.jpg">Blue Haulage Truck (WA0016)</option>
                  <option value="/public/assets/aistudio/IMG-20261215-WA0018_97adb372.jpg">Water Tower Storage (WA0018)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Project Description *</label>
                <textarea
                  required
                  rows={3}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Describe fabrication details, materials used, capacity..."
                  className="w-full px-3 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#F28C28] outline-none text-sm resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Client Name / Location</label>
                <input
                  type="text"
                  value={newClient}
                  onChange={(e) => setNewClient(e.target.value)}
                  placeholder="e.g. Major Petroleum Marketer, Ibadan"
                  className="w-full px-3 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#F28C28] outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Specifications (comma separated)</label>
                <input
                  type="text"
                  value={newSpecs}
                  onChange={(e) => setNewSpecs(e.target.value)}
                  placeholder="Capacity: 45,000L, High-Tensile Steel, NMDPRA Standard"
                  className="w-full px-3 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#F28C28] outline-none text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#F28C28] hover:bg-orange-600 text-white font-bold py-3 rounded-xl shadow-md transition-all text-sm"
              >
                Publish Project to Portfolio
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

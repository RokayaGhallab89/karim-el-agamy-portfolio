import { useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, Folder } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  FoodSubfolder,
  foodSubfolders,
  projects,
  ReelsGroup,
  reelsGroups,
  workCategories,
  WorkCategory,
} from '../data/portfolio';
import { PageShell } from '../components/PageShell';
import { ProjectCard } from '../components/ProjectCard';

type FilterTab = 'ALL WORK' | WorkCategory;

export function WorkPage() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<FilterTab>('ALL WORK');
  const [selectedReelsGroup, setSelectedReelsGroup] = useState<'ALL' | ReelsGroup>('ALL');
  const [selectedFoodSubfolder, setSelectedFoodSubfolder] = useState<'ALL' | FoodSubfolder>('ALL');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const publishedProjects = useMemo(
    () => projects.filter((p) => p.isPublished && p.verificationStatus === 'verified'),
    []
  );

  const tabs: FilterTab[] = ['ALL WORK', 'COMMERCIAL', 'BTS', 'REELS', 'PROMO'];

  const filteredProjects = useMemo(() => {
    let list = publishedProjects;
    if (selectedCategory !== 'ALL WORK') {
      list = list.filter((p) => p.category === selectedCategory);
    }
    if (selectedCategory === 'REELS' && selectedReelsGroup !== 'ALL') {
      list = list.filter((p) => p.parentGroup === selectedReelsGroup);
      if (selectedReelsGroup === 'Food' && selectedFoodSubfolder !== 'ALL') {
        list = list.filter((p) => p.subcategory === selectedFoodSubfolder);
      }
    }
    if (selectedCategory === 'REELS') {
      const gi = (g?: string) => {
        const i = reelsGroups.findIndex((x) => x === g);
        return i === -1 ? reelsGroups.length : i;
      };
      list = list.map((p, i) => ({ p, i })).sort((a, b) => gi(a.p.parentGroup) - gi(b.p.parentGroup) || a.i - b.i).map((x) => x.p);
    }
    return list;
  }, [publishedProjects, selectedCategory, selectedReelsGroup, selectedFoodSubfolder]);

  const activeCategoryMeta = workCategories.find((c) => c.id === selectedCategory) ?? null;

  const handleCategoryChange = (tab: FilterTab) => {
    setSelectedCategory(tab);
    setSelectedReelsGroup('ALL');
    setSelectedFoodSubfolder('ALL');
  };

  const useVerticalGrid =
    selectedCategory === 'REELS' ||
    (filteredProjects.length > 0 && filteredProjects.every((p) => p.aspectRatio === '9:16'));

  return (
    <PageShell pageTitle="Work">
      <section className="mx-auto max-w-[1440px] px-6 pb-24 pt-14 lg:px-12 lg:pt-20">
        <div className="border-b border-white/12 pb-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono text-xs tracking-[0.24em] text-[#D89B4E] tabular-nums">
              02 / WORK
            </span>
            <span className="font-mono text-xs text-[#B4AAA0] tabular-nums">
              {publishedProjects.length} Verified Projects · Vimeo & YouTube
            </span>
          </div>

          <h1 className="mt-5 font-display text-5xl font-semibold tracking-tight text-[#F4F0E9] sm:text-7xl">
            SELECTED WORK
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#B4AAA0]">
            {activeCategoryMeta
              ? activeCategoryMeta.description
              : 'Verified commercials, behind-the-scenes cuts, nested social reels, and campaign promos edited by Karim El Agamy.'}
          </p>

          {/* Primary Category Filter */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mt-8 flex flex-wrap items-center gap-2"
          >
            {tabs.map((tab) => {
              const isActive = selectedCategory === tab;
              const count =
                tab === 'ALL WORK'
                  ? publishedProjects.length
                  : publishedProjects.filter((p) => p.category === tab).length;
              return (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => handleCategoryChange(tab)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.16em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive
                      ? 'bg-[#F0BD75] font-semibold text-[#08090B]'
                      : 'border border-white/15 bg-[#111215] text-[#B4AAA0] hover:border-[#D89B4E]/50 hover:text-[#F4F0E9]'
                  }`}
                >
                  <span>{tab}</span>
                  <span className="font-mono text-[10px] opacity-75 tabular-nums">{count}</span>
                </button>
              );
            })}
          </div>

          {/* Secondary REELS Folder Navigation */}
          {selectedCategory === 'REELS' && (
            <div className="mt-6 border-t border-white/10 pt-6">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#B4AAA0]">
                <Folder className="h-3.5 w-3.5 text-[#D89B4E]" aria-hidden="true" />
                <span>Reels Folders</span>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedReelsGroup('ALL');
                    setSelectedFoodSubfolder('ALL');
                  }}
                  className={`px-3.5 py-2 text-xs whitespace-nowrap shrink-0 transition-colors ${
                    selectedReelsGroup === 'ALL'
                      ? 'border border-[#D89B4E]/60 bg-[#191A1F] text-[#F4F0E9]'
                      : 'border border-white/12 bg-[#08090B] text-[#B4AAA0] hover:text-[#F4F0E9]'
                  }`}
                >
                  All Reels ({publishedProjects.filter((p) => p.category === 'REELS').length})
                </button>

                {reelsGroups.map((group) => {
                  const count = publishedProjects.filter(
                    (p) => p.category === 'REELS' && p.parentGroup === group
                  ).length;
                  if (count === 0) return null;
                  const isActive = selectedReelsGroup === group;
                  return (
                    <button
                      key={group}
                      type="button"
                      onClick={() => {
                        setSelectedReelsGroup(group);
                        setSelectedFoodSubfolder('ALL');
                      }}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs whitespace-nowrap shrink-0 transition-colors ${
                        isActive
                          ? 'border border-[#D89B4E]/60 bg-[#191A1F] text-[#F4F0E9]'
                          : 'border border-white/12 bg-[#08090B] text-[#B4AAA0] hover:text-[#F4F0E9]'
                      }`}
                    >
                      <span>{group}</span>
                      <span className="font-mono text-[10px] opacity-70 tabular-nums">{count}</span>
                    </button>
                  );
                })}
              </div>

              {/* Nested Food Subfolders */}
              {selectedReelsGroup === 'Food' && (
                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
                  <span className="mr-1 inline-flex items-center gap-1 text-xs text-[#B4AAA0]">
                    <ChevronRight className="h-3.5 w-3.5 text-[#D89B4E]" aria-hidden="true" />
                    <span>Food Subfolders:</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedFoodSubfolder('ALL')}
                    className={`px-3 py-1.5 text-xs whitespace-nowrap shrink-0 transition-colors ${
                      selectedFoodSubfolder === 'ALL'
                        ? 'bg-[#F0BD75] font-medium text-[#08090B]'
                        : 'border border-white/12 bg-[#111215] text-[#B4AAA0] hover:text-[#F4F0E9]'
                    }`}
                  >
                    All Food
                  </button>
                  {foodSubfolders.map((sub) => {
                    const subCount = publishedProjects.filter(
                      (p) =>
                        p.category === 'REELS' &&
                        p.parentGroup === 'Food' &&
                        p.subcategory === sub
                    ).length;
                    if (subCount === 0) return null;
                    const isSubActive = selectedFoodSubfolder === sub;
                    return (
                      <button
                        key={sub}
                        type="button"
                        onClick={() => setSelectedFoodSubfolder(sub)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs whitespace-nowrap shrink-0 transition-colors ${
                          isSubActive
                            ? 'bg-[#F0BD75] font-medium text-[#08090B]'
                            : 'border border-white/12 bg-[#111215] text-[#B4AAA0] hover:text-[#F4F0E9]'
                        }`}
                      >
                        <span>{sub}</span>
                        <span className="font-mono text-[10px] opacity-70 tabular-nums">
                          {subCount}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Verified Project Grid (Inline Lazy Poster Playback) */}
        <AnimatePresence mode="wait">
          {filteredProjects.length > 0 ? (
            <motion.div
              key={`${selectedCategory}-${selectedReelsGroup}-${selectedFoodSubfolder}`}
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onMouseLeave={() => setHoveredId(null)}
              className={`mt-12 grid gap-8 ${
                useVerticalGrid
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                  : 'grid-cols-1 lg:grid-cols-2'
              }`}
            >
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  isDimmed={hoveredId !== null && hoveredId !== project.id}
                  onHoverStart={() => setHoveredId(project.id)}
                  onHoverEnd={() => setHoveredId(null)}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key={`empty-${selectedCategory}-${selectedReelsGroup}-${selectedFoodSubfolder}`}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-12 border border-white/12 bg-[#111215] p-8"
            >
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D89B4E]">
                Coming soon
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold text-[#F4F0E9]">
                {selectedFoodSubfolder !== 'ALL'
                  ? `${selectedFoodSubfolder} — New cuts in progress`
                  : `${selectedReelsGroup !== 'ALL' ? selectedReelsGroup : selectedCategory} — New cuts in progress`}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#B4AAA0]">
                Fresh work for this folder is being prepared. In the meantime, browse the rest of the
                work for the full selection.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

      </section>
    </PageShell>
  );
}

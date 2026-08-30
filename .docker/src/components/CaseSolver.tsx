"use client";

import { useState, useMemo } from "react";
import {
  Book,
  Code,
  Database,
  PenLine,
  Columns,
  LayoutGrid,
  ArrowLeftRight,
} from "lucide-react";
import { CaseBrief } from "./case-study/CaseBrief";
import { SQLWorkspace } from "./case-study/SQLWorkspace";
import { DatabaseSchema } from "./case-study/DatabaseSchema";
import { CaseNotes } from "./case-study/CaseNotes";
import type { Case } from "../types";
import { useTranslations } from "next-intl";

interface CaseSolverProps {
  caseData: Case;
  onBack?: () => void;
  onSolve?: () => void;
  caseStartTime?: number;
}

export function CaseSolver({ caseData }: CaseSolverProps) {
  const t = useTranslations();

  const tabs = [
    { id: "brief", label: t('caseSolver.caseBrief'), icon: Book },
    { id: "workspace", label: t('caseSolver.sqlWorkspace'), icon: Code },
    { id: "schema", label: t('caseSolver.schema'), icon: Database },
    { id: "notes", label: t('caseSolver.notes'), icon: PenLine, desktopOnly: true },
  ];

  const [activeTab, setActiveTab] = useState("brief");
  const [isSideBySide, setIsSideBySide] = useState(false);
  const [secondaryTab, setSecondaryTab] = useState("workspace");
  const [activeTabSelector, setActiveTabSelector] = useState<1 | 2>(1);
  const [flashingSelector, setFlashingSelector] = useState<1 | 2 | null>(null);

  // Toggle side-by-side view
  const handleSideBySideToggle = () => {
    if (!isSideBySide) {
      if (activeTab === "brief") {
        setSecondaryTab("workspace");
      } else if (activeTab === "workspace") {
        setSecondaryTab("schema");
      } else {
        setSecondaryTab("brief");
      }
      setActiveTabSelector(1);
    } else {
      setActiveTabSelector(1);
    }
    setIsSideBySide(!isSideBySide);
  };

  // Swap panel 1 and panel 2
  const handleSwapTabs = () => {
    const temp = activeTab;
    setActiveTab(secondaryTab);
    setSecondaryTab(temp);
  };

  // Tab switching logic: if already open in the other panel, flash that panel's button
  const handleTabClick = (tabId: string) => {
    if (isSideBySide) {
      if (activeTabSelector === 1) {
        if (tabId === secondaryTab) {
          // Already in panel 2 -> flash panel 2 button in reddish tone
          setFlashingSelector(2);
          setTimeout(() => setFlashingSelector(null), 1000);
          return;
        }
        setActiveTab(tabId);
      } else {
        if (tabId === activeTab) {
          // Already in panel 1 -> flash panel 1 button in reddish tone
          setFlashingSelector(1);
          setTimeout(() => setFlashingSelector(null), 1000);
          return;
        }
        setSecondaryTab(tabId);
      }
    } else {
      setActiveTab(tabId);
    }
  };

  // Create all components once
  const tabComponents = useMemo(
    () => ({
      brief: <CaseBrief caseData={caseData} />,
      workspace: <SQLWorkspace caseId={caseData.id} />,
      schema: <DatabaseSchema caseId={caseData.id} />,
      notes: <CaseNotes caseId={caseData.id} />,
    }),
    [caseData]
  );

  return (
    <div className="min-h-screen bg-amber-50/50">
      {/* Mobile Header */}
      <div className="lg:hidden bg-amber-100 border-b border-amber-200 sticky top-0 z-50">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center font-detective font-bold text-amber-900 text-base">
            <img src="/favicon-96x96.png" alt="Logo" className="w-6 h-6 mr-2 object-contain" />
            {caseData.title}
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="border-t border-amber-200 overflow-x-auto">
          <div className="flex p-2 gap-2 min-w-full justify-center lg:justify-start">
            {tabs
              .filter((tab) => !tab.desktopOnly)
              .map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => handleTabClick(tab.id)}
                    className={`
                    flex items-center px-3 py-2 rounded-lg font-detective text-sm whitespace-nowrap
                    ${
                      isActive
                        ? "bg-amber-200 text-amber-900 font-bold shadow-sm"
                        : "bg-amber-100/50 text-amber-700 hover:bg-amber-100"
                    }
                  `}
                  >
                    <Icon className="w-4 h-4 mr-1.5" />
                    {tab.label}
                  </button>
                );
              })}
          </div>
        </div>
      </div>

      {/* Desktop Header */}
      <div className="hidden lg:block max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center text-amber-950 font-detective text-2xl font-bold tracking-wide">
            <img src="/favicon-96x96.png" alt="Logo" className="w-8 h-8 mr-3 object-contain" />
            SQLNoir — {caseData.title}
          </div>
          <div className="flex items-center gap-3">
            {isSideBySide && (
              <button
                onClick={handleSwapTabs}
                title="Inverser les deux onglets"
                className="flex items-center px-3 py-1.5 rounded-lg font-detective text-sm bg-amber-100/70 text-amber-800 hover:bg-amber-200 transition-colors border border-amber-900/10"
              >
                <ArrowLeftRight className="w-4 h-4 mr-1.5" />
                Inverser
              </button>
            )}
            <button
              onClick={handleSideBySideToggle}
              className={`
                flex items-center px-3 py-1.5 rounded-lg font-detective text-sm transition-colors
                ${
                  isSideBySide
                    ? "bg-amber-200 text-amber-900 font-medium"
                    : "bg-amber-100/50 text-amber-700 hover:bg-amber-100"
                }
              `}
            >
              {isSideBySide ? (
                <LayoutGrid className="w-4 h-4 mr-2" />
              ) : (
                <Columns className="w-4 h-4 mr-2" />
              )}
              {isSideBySide ? t('caseSolver.stackView') : t('caseSolver.sideBySide')}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 pb-8 mt-4 lg:mt-0">
        <div className="bg-amber-50 rounded-lg shadow-lg border border-amber-900/10">
          {/* Desktop Navigation */}
          <div className="hidden lg:block border-b border-amber-900/10">
            <div className="flex items-center justify-between">
              <div className="flex">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const isSelectedInActive = activeTabSelector === 1 ? activeTab === tab.id : secondaryTab === tab.id;
                  const isSelectedInOther = activeTabSelector === 1 ? secondaryTab === tab.id : activeTab === tab.id;

                  let activeClass = "text-amber-700 hover:bg-amber-100/50";
                  if (isSideBySide) {
                    if (isSelectedInActive) {
                      activeClass = "bg-amber-100 text-amber-900 border-b-2 border-amber-900 font-bold";
                    } else if (isSelectedInOther) {
                      activeClass = "bg-amber-50 text-amber-700/80 border-b-2 border-amber-300";
                    }
                  } else if (activeTab === tab.id) {
                    activeClass = "bg-amber-100 text-amber-900 border-b-2 border-amber-900 font-bold";
                  }

                  return (
                    <button
                      key={tab.id}
                      onClick={() => handleTabClick(tab.id)}
                      className={`
                        flex items-center px-6 py-4 font-detective text-sm focus:outline-none whitespace-nowrap transition-colors
                        ${activeClass}
                      `}
                    >
                      <Icon className="w-4 h-4 mr-2" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>
              {isSideBySide && (
                <div className="flex items-center gap-2 bg-amber-100 rounded-lg p-1 mr-4">
                  <button
                    onClick={() => setActiveTabSelector(1)}
                    className={`px-3 py-1.5 rounded-md font-detective text-sm transition-all duration-200 ${
                      flashingSelector === 1
                        ? "bg-red-800 text-amber-50 ring-2 ring-red-600 animate-pulse font-bold shadow-md"
                        : activeTabSelector === 1
                        ? "bg-amber-800 text-amber-50 shadow-sm font-medium"
                        : "text-amber-700 hover:bg-amber-200/50"
                    }`}
                  >
                    {t('caseSolver.tab1')}
                  </button>
                  <button
                    onClick={() => setActiveTabSelector(2)}
                    className={`px-3 py-1.5 rounded-md font-detective text-sm transition-all duration-200 ${
                      flashingSelector === 2
                        ? "bg-red-800 text-amber-50 ring-2 ring-red-600 animate-pulse font-bold shadow-md"
                        : activeTabSelector === 2
                        ? "bg-amber-800 text-amber-50 shadow-sm font-medium"
                        : "text-amber-700 hover:bg-amber-200/50"
                    }`}
                  >
                    {t('caseSolver.tab2')}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Tab Content */}
          <div
            className={`p-4 lg:p-6 ${
              isSideBySide ? "lg:flex lg:gap-6 overflow-hidden" : ""
            }`}
          >
            <div className={`${isSideBySide ? "lg:w-1/2 min-w-0" : ""}`}>
              {isSideBySide && (
                <div className="mb-3 text-sm font-detective font-semibold text-amber-900 border-b border-amber-200 pb-2">
                  {t('caseSolver.tab1')} : {tabs.find((t) => t.id === activeTab)?.label}
                </div>
              )}
              {Object.entries(tabComponents).map(([id, component]) => (
                <div key={id} className={activeTab === id ? "" : "hidden"}>
                  {component}
                </div>
              ))}
            </div>
            {isSideBySide && (
              <div className="hidden lg:block lg:w-1/2 min-w-0 border-l border-amber-200 pl-6">
                <div className="mb-3 text-sm font-detective font-semibold text-amber-900 border-b border-amber-200 pb-2">
                  {t('caseSolver.tab2')} : {tabs.find((t) => t.id === secondaryTab)?.label}
                </div>
                {Object.entries(tabComponents).map(([id, component]) => (
                  <div key={id} className={secondaryTab === id ? "" : "hidden"}>
                    {component}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

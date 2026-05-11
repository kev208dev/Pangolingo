import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { Flame, Star, Trophy, ArrowLeft, Check, X, ChevronRight, BookOpen } from 'lucide-react';

// --- [ 데이터 정의 ] ---

const LEVEL_SYSTEM = [
  { level: 1, name: "인턴", minXp: 0 },
  { level: 2, name: "주니어", minXp: 100 },
  { level: 3, name: "주니어인데 시니어 감성", minXp: 250 },
  { level: 4, name: "PM 빙의자", minXp: 500 },
  { level: 5, name: "판교 네이티브", minXp: 900 },
  { level: 6, name: "조직문화 그 자체", minXp: 1500 },
];

const LESSONS_DATA = [
  {
    id: "lesson-1",
    category: "기본 판교어",
    title: "가장 자주 쓰는 기본 표현",
    description: "얼라인, 싱크 등 숨쉬듯이 쓰는 단어들",
    questions: [
      {
        id: "q1-1",
        type: "multiple-choice",
        question: '"회의하자"를 판교식으로 가장 적절하게 바꾸면?',
        options: ["회의실 예약할까요?", "싱크 한번 맞추시죠.", "대화 좀 합시다.", "미팅 어떠세요?"],
        answer: 1,
        explanation: "짧고 자연스러운 회의 제안 표현으로 '싱크(Sync)'를 자주 사용합니다."
      },
      {
        id: "q1-2",
        type: "multiple-choice",
        question: '"대충 방향 정하자"를 판교식으로 바꾸면?',
        options: ["대충 합의하시죠.", "어떻게 할지 정합시다.", "큰 방향성부터 얼라인하시죠.", "일단 진행하시죠."],
        answer: 2,
        explanation: "상세 실행 전에 방향을 합의하는 것을 '방향성을 얼라인(Align)한다'고 표현합니다."
      },
      {
        id: "q1-3",
        type: "fill-in-the-blank",
        question: '빈칸에 들어갈 알맞은 말은? "이번 프로젝트가 비즈니스에 미치는 [ ___ ]가 어느 정도일까요?"',
        options: ["데미지", "어그로", "임팩트", "가성비"],
        answer: 2,
        explanation: "결과물이나 영향력을 주로 '임팩트(Impact)'라고 표현합니다."
      },
      {
        id: "q1-4",
        type: "multiple-choice",
        question: '"이건 별로다"를 판교식으로 완곡하게 바꾸면?',
        options: ["임팩트 대비 코스트가 좀 있어 보입니다.", "이건 안 하는 게 낫습니다.", "너무 구립니다.", "수익성이 없습니다."],
        answer: 0,
        explanation: "부정적인 평가를 직설적으로 하기보다 '비용/효과(코스트/임팩트)' 관점으로 돌려서 표현합니다."
      },
      {
        id: "q1-5",
        type: "multiple-choice",
        question: '"나중에 하자"를 판교식으로 바꾸면?',
        options: ["다음에 합시다.", "다음 스프린트 백로그로 넘기죠.", "나중에 생각합시다.", "우선순위에서 뺍시다."],
        answer: 1,
        explanation: "직접적인 미룸보다 '백로그(Backlog)', '스프린트(Sprint)' 같은 애자일 용어를 쓰면 판교식 느낌이 강해집니다."
      }
    ]
  },
  {
    id: "lesson-2",
    category: "회의체 말투",
    title: "회의/논의에서 쓰는 표현",
    description: "아젠다, 팔로업, 액션아이템",
    questions: [
      {
        id: "q2-1",
        type: "multiple-choice",
        question: '"오늘 회의 주제가 뭡니까?"를 판교식으로 바꾸면?',
        options: ["오늘 무슨 얘기 하나요?", "오늘 회의 안건이 뭔가요?", "오늘 미팅 아젠다가 어떻게 될까요?", "주제 공유 부탁드립니다."],
        answer: 2,
        explanation: "회의 안건이나 논의 주제를 '아젠다(Agenda)'라고 부릅니다."
      },
      {
        id: "q2-2",
        type: "multiple-choice",
        question: '"이건 누가 처리하나요?"를 판교식으로 바꾸면?',
        options: ["누가 하실래요?", "담당자가 누구시죠?", "이건 누가 팔로업 하시나요?", "이거 누가 책임지나요?"],
        answer: 2,
        explanation: "어떤 일을 이어서 진행하고 챙기는 것을 '팔로업(Follow-up)한다'고 합니다."
      },
      {
        id: "q2-3",
        type: "meaning",
        question: '회의가 끝난 후 "액션 아이템 정리해서 공유드릴게요"의 의미는?',
        options: ["회의록을 예쁘게 꾸며서 주겠다.", "회의 후 각자 실행해야 할 구체적인 과제를 정리해주겠다.", "다음 회의 시간을 잡아주겠다.", "회의 중 나온 아이디어를 평가해주겠다."],
        answer: 1,
        explanation: "액션 아이템(Action Item)은 회의 결과로 도출된 '누가, 언제까지, 무엇을 할 것인가'에 대한 구체적인 실행 항목입니다."
      },
      {
        id: "q2-4",
        type: "multiple-choice",
        question: '"상황 공유 좀 해주세요"를 판교식으로 바꾸면?',
        options: ["어떻게 되고 있나요?", "진행 상황 쉐어 부탁드립니다.", "지금 어디까지 했나요?", "보고서 올려주세요."],
        answer: 1,
        explanation: "공유하다라는 말 대신 '쉐어(Share)하다'를 자주 섞어 씁니다."
      },
      {
        id: "q2-5",
        type: "multiple-choice",
        question: '"유관 부서 다 같이 모여서 얘기하자"를 판교식으로 바꾸면?',
        options: ["다 같이 회의합시다.", "타운홀 미팅에서 얼라인 맞추시죠.", "전체 공지 때리시죠.", "회식하면서 얘기하시죠."],
        answer: 1,
        explanation: "관련자들이 모두 모여 큰 방향성을 맞추는 대규모 회의를 '타운홀 미팅'으로 부르곤 합니다."
      }
    ]
  },
  {
    id: "lesson-3",
    category: "거절/방어 표현",
    title: "직설적이지 않게 거절하기",
    description: "리소스, R&R, 타임라인 방어전",
    questions: [
      {
        id: "q3-1",
        type: "multiple-choice",
        question: '"지금은 바빠서 못 해요"를 가장 부드러운 판교식으로 말하면?',
        options: ["지금 하기 싫습니다.", "나중에 합시다.", "현재 리소스상 우선순위 조정이 필요합니다.", "제 일이 너무 많습니다."],
        answer: 2,
        explanation: "직접적인 거절보다는 '리소스(인력/시간)'와 '우선순위'를 언급하여 논리적으로 방어합니다."
      },
      {
        id: "q3-2",
        type: "multiple-choice",
        question: '"그거 제 일 아닌데요"를 판교식으로 바꾸면?',
        options: ["저 말고 다른 사람 시키세요.", "제 R&R 범위를 벗어나는 것 같습니다.", "제가 할 일이 아닙니다.", "담당자 찾아서 요청하세요."],
        answer: 1,
        explanation: "역할과 책임(Roles & Responsibilities)을 뜻하는 'R&R'을 사용하여 업무 경계를 명확히 합니다."
      },
      {
        id: "q3-3",
        type: "multiple-choice",
        question: '"일정이 너무 촉박합니다"를 판교식으로 바꾸면?',
        options: ["시간이 없습니다.", "타임라인이 조금 타이트하네요.", "기한을 늘려주세요.", "이 날짜엔 절대 못 합니다."],
        answer: 1,
        explanation: "일정을 '타임라인', 촉박하다를 '타이트(Tight)하다'로 표현하여 전문적인 뉘앙스를 줍니다."
      },
      {
        id: "q3-4",
        type: "meaning",
        question: '"이 부분은 스코프 아웃 하시죠"의 의미는?',
        options: ["자세히 들여다보자.", "이번 개발 범위에서 제외하자.", "외주를 주자.", "우선순위를 제일 높이자."],
        answer: 1,
        explanation: "프로젝트 범위(Scope)에서 제외(Out)시킨다는 의미로, 일정 방어를 위해 기능을 뺄 때 자주 씁니다."
      },
      {
        id: "q3-5",
        type: "multiple-choice",
        question: '"왜 해야 하는지 모르겠어요"를 판교식으로 바꾸면?',
        options: ["이거 왜 합니까?", "이 기능의 와이(Why)가 명확하지 않은 것 같습니다.", "기획이 별로네요.", "안 하는 게 낫습니다."],
        answer: 1,
        explanation: "목적이나 이유를 'Why'라고 부르며, 이것이 명확하지 않다고 표현하여 기획의 당위성을 되묻습니다."
      }
    ]
  }
];

// --- [ 유틸리티 함수 ] ---

const getTodayString = () => {
  const today = new Date();
  return `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;
};

const getLevelInfo = (xp) => {
  let currentLevel = LEVEL_SYSTEM[0];
  let nextLevel = LEVEL_SYSTEM[1];

  for (let i = 0; i < LEVEL_SYSTEM.length; i++) {
    if (xp >= LEVEL_SYSTEM[i].minXp) {
      currentLevel = LEVEL_SYSTEM[i];
      nextLevel = LEVEL_SYSTEM[i + 1] || null;
    }
  }
  return { currentLevel, nextLevel };
};

// --- [ 메인 컴포넌트 ] ---

export default function App() {
  // --- 상태 관리 (LocalStorage 연동) ---
  const [userData, setUserData] = useState(() => {
    const saved = localStorage.getItem('pangolingo_user');
    if (saved) {
      return JSON.parse(saved);
    }
    return {
      xp: 0,
      streak: 0,
      lastStudyDate: null,
      completedLessons: [],
    };
  });

  const [currentScreen, setCurrentScreen] = useState('landing'); // landing, home, lesson, result
  const [activeLessonId, setActiveLessonId] = useState(null);
  
  // 학습 세션 상태
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isChecked, setIsChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [sessionScore, setSessionScore] = useState(0);
  const [sessionStats, setSessionStats] = useState(null);

  // 데이터 영구 저장
  useEffect(() => {
    localStorage.setItem('pangolingo_user', JSON.stringify(userData));
  }, [userData]);

  // --- 네비게이션 함수 ---
  const goHome = () => {
    setCurrentScreen('home');
    setActiveLessonId(null);
    setQuestionIndex(0);
    setSelectedOption(null);
    setIsChecked(false);
    setSessionScore(0);
  };

  const startLesson = (lessonId) => {
    setActiveLessonId(lessonId);
    setQuestionIndex(0);
    setSelectedOption(null);
    setIsChecked(false);
    setSessionScore(0);
    setCurrentScreen('lesson');
  };

  // --- 학습 로직 ---
  const activeLesson = LESSONS_DATA.find(l => l.id === activeLessonId);
  const currentQuestion = activeLesson?.questions[questionIndex];

  const handleCheck = () => {
    if (selectedOption === null) return;
    
    const correct = selectedOption === currentQuestion.answer;
    setIsCorrect(correct);
    setIsChecked(true);
    
    if (correct) {
      setSessionScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (questionIndex < activeLesson.questions.length - 1) {
      setQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsChecked(false);
    } else {
      finishLesson();
    }
  };

  const finishLesson = () => {
    const today = getTodayString();
    let earnedXp = sessionScore * 5;
    earnedXp += 30;
    
    let isPerfect = sessionScore === activeLesson.questions.length;
    if (isPerfect) earnedXp += 20;
    
    let isFirstToday = false;
    let newStreak = userData.streak;

    if (userData.lastStudyDate !== today) {
      isFirstToday = true;
      earnedXp += 10;
      
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayString = `${yesterday.getFullYear()}-${yesterday.getMonth() + 1}-${yesterday.getDate()}`;
      
      if (userData.lastStudyDate === yesterdayString) {
        newStreak += 1;
      } else {
        newStreak = 1;
      }
    }

    const newCompletedLessons = userData.completedLessons.includes(activeLessonId) 
      ? userData.completedLessons 
      : [...userData.completedLessons, activeLessonId];

    setSessionStats({
      score: sessionScore,
      total: activeLesson.questions.length,
      earnedXp,
      isPerfect,
      isFirstToday,
      newStreak
    });

    setUserData(prev => ({
      ...prev,
      xp: prev.xp + earnedXp,
      streak: newStreak,
      lastStudyDate: today,
      completedLessons: newCompletedLessons
    }));

    setCurrentScreen('result');
  };

  // --- 렌더링 ---

  if (currentScreen === 'landing') {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center font-sans">
        <div className="max-w-md w-full flex flex-col items-center space-y-8">
          {/* 듀오링고 스타일 로고 영역 */}
          <div className="mb-4">
            <h1 className="text-5xl font-extrabold text-[#58cc02] tracking-tight">Pangolingo</h1>
            <p className="text-[#58cc02] font-extrabold mt-2 text-xl opacity-80">판교링고</p>
          </div>
          
          <div className="space-y-4">
            <h2 className="text-2xl font-extrabold text-[#4b4b4b]">
              무료로 판교 말투를<br/>배워보세요!
            </h2>
            <p className="text-[#afafaf] font-bold">
              스타트업, IT 업계 필수 소통 언어.<br/>하루 3분, 재미있게 얼라인합니다.
            </p>
          </div>

          <button 
            onClick={() => setCurrentScreen('home')}
            className="w-full bg-[#58cc02] hover:bg-[#46a302] text-white font-extrabold uppercase py-4 rounded-2xl shadow-[0_4px_0_0_#58a700] active:shadow-[0_0px_0_0_#58a700] active:translate-y-1 transition-all text-lg tracking-wider"
          >
            시작하기
          </button>
        </div>
      </div>
    );
  }

  if (currentScreen === 'home') {
    const { currentLevel, nextLevel } = getLevelInfo(userData.xp);
    
    return (
      <div className="min-h-screen bg-white pb-24 font-sans selection:bg-[#ddf4ff]">
        {/* 상단 듀오링고 헤더 */}
        <div className="bg-white sticky top-0 z-20 border-b-2 border-[#e5e5e5] px-4 py-3 flex justify-between items-center max-w-2xl mx-auto">
          <div className="font-extrabold text-[#58cc02] text-2xl tracking-tighter">Pangolingo</div>
          <div className="flex items-center space-x-6 font-extrabold text-[#4b4b4b]">
            <div className="flex items-center text-[#ffc800]">
              <Flame className="w-6 h-6 mr-1" fill="currentColor" />
              <span>{userData.streak}</span>
            </div>
            <div className="flex items-center text-[#1cb0f6]">
              <Star className="w-6 h-6 mr-1" fill="currentColor" />
              <span>{userData.xp}</span>
            </div>
          </div>
        </div>

        <div className="max-w-2xl mx-auto px-4 py-6">
          
          {/* 유닛 헤더 (섹션 타이틀) */}
          <div className="bg-[#58cc02] rounded-2xl p-4 sm:p-6 mb-8 text-white shadow-[0_4px_0_0_#58a700] flex items-center justify-between">
            <div>
              <h2 className="font-bold text-lg opacity-90">유닛 1</h2>
              <h3 className="font-extrabold text-2xl mt-1">판교어 마스터하기</h3>
            </div>
            <BookOpen className="w-12 h-12 opacity-80" />
          </div>

          {/* 듀오링고 스타일의 지그재그 패스(경로) UI */}
          <div className="relative flex flex-col items-center py-6 w-full">
            {LESSONS_DATA.map((lesson, idx) => {
              const isCompleted = userData.completedLessons.includes(lesson.id);
              // 다음 진행할 레슨인지 확인
              const isCurrent = !isCompleted && (idx === 0 || userData.completedLessons.includes(LESSONS_DATA[idx-1].id));
              const isLocked = !isCompleted && !isCurrent;
              
              // 지그재그 배치를 위한 X축 오프셋
              const offsets = [0, 45, 80, 45, 0, -45, -80, -45];
              const offset = offsets[idx % offsets.length];

              return (
                <div key={lesson.id} className="relative my-6" style={{ transform: `translateX(${offset}px)` }}>
                  
                  {/* 시작 툴팁 (현재 레슨) */}
                  {isCurrent && (
                    <div className="absolute -top-14 left-1/2 -translate-x-1/2 bg-white border-2 border-[#e5e5e5] text-[#58cc02] font-extrabold px-4 py-2 rounded-xl whitespace-nowrap shadow-[0_2px_0_0_#e5e5e5] animate-bounce z-10">
                      시작
                      <div className="absolute w-3 h-3 bg-white border-b-2 border-r-2 border-[#e5e5e5] rotate-45 -bottom-2 left-1/2 -translate-x-1/2"></div>
                    </div>
                  )}

                  <button
                    disabled={isLocked}
                    onClick={() => startLesson(lesson.id)}
                    className={`relative w-20 h-20 rounded-full flex items-center justify-center transition-all z-10 
                      ${isCompleted 
                        ? 'bg-[#58cc02] text-white shadow-[0_6px_0_0_#58a700] hover:bg-[#46a302] active:translate-y-[6px] active:shadow-none' 
                        : isCurrent
                          ? 'bg-[#58cc02] text-white shadow-[0_6px_0_0_#58a700] hover:bg-[#46a302] active:translate-y-[6px] active:shadow-none ring-4 ring-[#d7ffb8] ring-offset-2'
                          : 'bg-[#e5e5e5] text-[#afafaf] shadow-[0_6px_0_0_#cecece]'
                      }
                    `}
                  >
                    {isCompleted ? (
                      <Check className="w-10 h-10" strokeWidth={4} />
                    ) : (
                      <Star className="w-10 h-10" fill="currentColor" />
                    )}
                  </button>

                  {/* 노드 사이 연결선 (마지막 요소 제외) */}
                  {idx < LESSONS_DATA.length - 1 && (
                    <div 
                      className={`absolute top-20 left-1/2 w-4 h-24 -z-10 -translate-x-1/2 ${isCompleted ? 'bg-[#58cc02]' : 'bg-[#e5e5e5]'}`}
                      style={{
                        transform: `translateX(-50%) rotate(${offsets[(idx+1)%offsets.length] > offset ? '-20deg' : offsets[(idx+1)%offsets.length] < offset ? '20deg' : '0deg'})`,
                        transformOrigin: 'top center'
                      }}
                    ></div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 하단 네비게이션 탭 (모조) */}
        <div className="fixed bottom-0 w-full bg-white border-t-2 border-[#e5e5e5] flex justify-around p-3 pb-safe z-30 max-w-2xl left-1/2 -translate-x-1/2">
          <button className="p-2 text-[#1cb0f6] bg-[#ddf4ff] rounded-xl"><BookOpen className="w-8 h-8" /></button>
          <button className="p-2 text-[#afafaf] hover:bg-gray-50 rounded-xl"><Trophy className="w-8 h-8" /></button>
          <button className="p-2 text-[#afafaf] hover:bg-gray-50 rounded-xl"><Star className="w-8 h-8" /></button>
        </div>
      </div>
    );
  }

  if (currentScreen === 'lesson' && currentQuestion) {
    const progress = (questionIndex / activeLesson.questions.length) * 100;

    return (
      <div className="min-h-screen bg-white flex flex-col max-w-2xl mx-auto font-sans">
        
        {/* 상단 프로그레스 바 영역 */}
        <div className="pt-6 px-4 flex items-center space-x-4">
          <button onClick={goHome} className="text-[#afafaf] hover:text-[#4b4b4b] transition-colors">
            <X className="w-8 h-8" strokeWidth={3} />
          </button>
          <div className="flex-1 h-5 bg-[#e5e5e5] rounded-full overflow-hidden p-1">
            <div 
              className="h-full bg-[#58cc02] rounded-full transition-all duration-300 relative"
              style={{ width: `${Math.max(progress, 5)}%` }}
            >
              {/* 듀오링고 특유의 프로그레스 바 하이라이트 효과 */}
              <div className="absolute top-1 left-2 right-2 h-1.5 bg-white/30 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* 문제 영역 */}
        <div className="flex-1 px-4 pt-10 pb-40 flex flex-col overflow-y-auto">
          <h2 className="text-[22px] sm:text-2xl font-extrabold text-[#3c3c3c] mb-10 leading-tight">
            {currentQuestion.question}
          </h2>

          <div className="space-y-3 mt-auto">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedOption === idx;
              
              // 듀오링고 선택지 스타일링
              let btnClass = "border-[#e5e5e5] text-[#4b4b4b] shadow-[0_2px_0_0_#e5e5e5] hover:bg-[#f7f7f7] active:translate-y-[2px] active:shadow-none";
              
              if (isSelected) {
                btnClass = "border-[#84d8ff] bg-[#ddf4ff] text-[#1cb0f6] shadow-[0_2px_0_0_#84d8ff] active:translate-y-[2px] active:shadow-none";
              }

              // 체크 후 정답/오답 표시 스타일링 (듀오링고는 정답 확인 후 선택지 색도 바뀜)
              if (isChecked) {
                if (idx === currentQuestion.answer) {
                  btnClass = "border-[#d7ffb8] bg-[#d7ffb8] text-[#58a700] shadow-[0_2px_0_0_#b2f27c]";
                } else if (isSelected && idx !== currentQuestion.answer) {
                  btnClass = "border-[#ffdfe0] bg-[#ffdfe0] text-[#ea2b2b] shadow-[0_2px_0_0_#ffb3b8]";
                } else {
                  btnClass = "border-[#e5e5e5] text-[#afafaf] opacity-50 shadow-[0_2px_0_0_#e5e5e5]";
                }
              }

              return (
                <button
                  key={idx}
                  disabled={isChecked}
                  onClick={() => setSelectedOption(idx)}
                  className={`w-full text-left p-4 rounded-2xl border-2 transition-all font-bold text-[17px] ${btnClass}`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* 듀오링고 시그니처: 하단 피드백 & 액션 패널 */}
        <div className={`fixed bottom-0 left-0 right-0 z-50 border-t-2 transition-colors duration-200
          ${!isChecked ? 'bg-white border-[#e5e5e5]' : isCorrect ? 'bg-[#d7ffb8] border-[#d7ffb8]' : 'bg-[#ffdfe0] border-[#ffdfe0]'}
        `}>
          <div className="max-w-2xl mx-auto p-4 sm:p-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 sm:gap-8">
            
            {/* 피드백 메시지 */}
            {isChecked ? (
              <div className="flex-1">
                <div className={`flex items-center font-extrabold text-2xl mb-2 ${isCorrect ? 'text-[#58a700]' : 'text-[#ea2b2b]'}`}>
                  {isCorrect ? (
                    <><div className="bg-[#58cc02] rounded-full p-1.5 mr-3"><Check className="w-6 h-6 text-white" strokeWidth={4} /></div> 정답입니다!</>
                  ) : (
                    <><div className="bg-[#ff4b4b] rounded-full p-1.5 mr-3"><X className="w-6 h-6 text-white" strokeWidth={4} /></div> 틀렸습니다.</>
                  )}
                </div>
                <p className={`font-bold text-[15px] ${isCorrect ? 'text-[#58a700]' : 'text-[#ea2b2b]'}`}>
                  {currentQuestion.explanation}
                </p>
              </div>
            ) : (
              <div className="flex-1 hidden sm:block"></div>
            )}

            {/* 메인 액션 버튼 */}
            <div className="w-full sm:w-[150px] shrink-0">
              {!isChecked ? (
                <button
                  onClick={handleCheck}
                  disabled={selectedOption === null}
                  className={`w-full py-3.5 rounded-2xl font-extrabold uppercase tracking-wide text-[15px] transition-all
                    ${selectedOption !== null 
                      ? 'bg-[#58cc02] text-white shadow-[0_4px_0_0_#58a700] hover:bg-[#46a302] active:translate-y-1 active:shadow-none' 
                      : 'bg-[#e5e5e5] text-[#afafaf] cursor-not-allowed'
                    }
                  `}
                >
                  확인
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className={`w-full py-3.5 rounded-2xl font-extrabold uppercase tracking-wide text-[15px] text-white active:translate-y-1 active:shadow-none transition-all
                    ${isCorrect ? 'bg-[#58cc02] shadow-[0_4px_0_0_#58a700] hover:bg-[#46a302]' : 'bg-[#ff4b4b] shadow-[0_4px_0_0_#ea2b2b] hover:bg-[#ff2b2b]'}
                  `}
                >
                  계속하기
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (currentScreen === 'result' && sessionStats) {
    return (
      <div className="min-h-screen bg-white flex flex-col max-w-2xl mx-auto px-4 py-8 font-sans">
        <div className="flex-1 flex flex-col justify-center items-center text-center space-y-6">
          
          <div className="w-40 h-40 bg-[#ffc800] rounded-full flex items-center justify-center shadow-[0_8px_0_0_#d4a600] animate-bounce mb-4">
             <Trophy className="w-20 h-20 text-white" strokeWidth={3} />
          </div>

          <div>
            <h1 className="text-4xl font-extrabold text-[#ffc800] mb-2 drop-shadow-sm">레슨 완료!</h1>
            <p className="text-[#ffc800] font-extrabold text-lg opacity-80">훌륭합니다!</p>
          </div>

          {/* 스탯 카드 */}
          <div className="w-full grid grid-cols-2 gap-4 mt-8">
            <div className="bg-white rounded-2xl p-4 border-2 border-[#e5e5e5] flex flex-col items-center shadow-[0_4px_0_0_#e5e5e5]">
              <div className="text-[#ffc800] mb-1"><Flame className="w-8 h-8" fill="currentColor"/></div>
              <div className="text-sm font-extrabold text-[#afafaf] mb-1">스트릭</div>
              <div className="text-2xl font-extrabold text-[#ffc800]">{sessionStats.newStreak}일</div>
            </div>
            
            <div className="bg-white rounded-2xl p-4 border-2 border-[#e5e5e5] flex flex-col items-center shadow-[0_4px_0_0_#e5e5e5]">
              <div className="text-[#1cb0f6] mb-1"><Star className="w-8 h-8" fill="currentColor"/></div>
              <div className="text-sm font-extrabold text-[#afafaf] mb-1">획득 XP</div>
              <div className="text-2xl font-extrabold text-[#1cb0f6]">+{sessionStats.earnedXp}</div>
            </div>
          </div>
        </div>

        {/* 결과창 하단 고정 버튼 */}
        <div className="fixed bottom-0 left-0 right-0 p-4 border-t-2 border-[#e5e5e5] bg-white max-w-2xl mx-auto z-50">
          <button 
            onClick={goHome}
            className="w-full bg-[#58cc02] hover:bg-[#46a302] text-white font-extrabold uppercase py-3.5 rounded-2xl shadow-[0_4px_0_0_#58a700] active:shadow-none active:translate-y-1 transition-all text-lg tracking-wider"
          >
            계속하기
          </button>
        </div>
      </div>
    );
  }

  return null;
}

const rootElement = document.getElementById('root');

if (rootElement) {
  createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}

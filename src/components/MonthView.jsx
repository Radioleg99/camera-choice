import React, { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Calendar, ImageIcon } from 'lucide-react';

const MonthView = ({ entries = [] }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // 获取当月的日历数据
  const calendarData = useMemo(() => {
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // 填充上月的空白天数
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push({ day: null, date: null });
    }
    
    // 填充当月的天数
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const entry = entries.find(e => e.date === dateStr);
      days.push({
        day,
        date: dateStr,
        entry,
        isToday: new Date().toISOString().split('T')[0] === dateStr,
      });
    }

    return days;
  }, [year, month, entries]);

  // 获取当月的所有记录
  const monthEntries = useMemo(() => {
    const monthStr = `${year}-${String(month + 1).padStart(2, '0')}`;
    return entries
      .filter(e => e.date.startsWith(monthStr))
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [entries, year, month]);

  // 统计数据
  const stats = useMemo(() => {
    const monthStr = `${year}-${String(month + 1).padStart(2, '0')}`;
    const monthPhotos = entries.filter(e => e.date.startsWith(monthStr));
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    return {
      total: monthPhotos.length,
      rate: Math.round((monthPhotos.length / daysInMonth) * 100),
    };
  }, [entries, year, month]);

  const goToPrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
    setSelectedDate(null);
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
    setSelectedDate(null);
  };

  const monthNames = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];
  const weekDays = ['日', '一', '二', '三', '四', '五', '六'];

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="px-5 pb-32 pt-6">
      {/* 月份导航 */}
      <div className="flex items-center justify-between mb-6">
        <button 
          onClick={goToPrevMonth}
          className="p-2 hover:bg-neutral-100 rounded-full transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-neutral-600" />
        </button>
        <div className="text-center">
          <h1 className="text-xl font-bold text-neutral-900">{monthNames[month]}</h1>
          <p className="text-sm text-neutral-400">{year}</p>
        </div>
        <button 
          onClick={goToNextMonth}
          className="p-2 hover:bg-neutral-100 rounded-full transition-colors"
        >
          <ChevronRight className="w-5 h-5 text-neutral-600" />
        </button>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-white p-4 rounded-2xl border border-neutral-100">
          <p className="text-3xl font-bold text-neutral-900">{stats.total}</p>
          <p className="text-sm text-neutral-500 mt-1">本月记录</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-neutral-100">
          <p className="text-3xl font-bold text-amber-600">{stats.rate}%</p>
          <p className="text-sm text-neutral-500 mt-1">打卡率</p>
        </div>
      </div>

      {/* 日历 */}
      <div className="bg-white rounded-3xl p-4 shadow-sm border border-neutral-100 mb-6">
        {/* 星期标题 */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {weekDays.map(day => (
            <div key={day} className="text-center text-xs font-medium text-neutral-400 py-2">
              {day}
            </div>
          ))}
        </div>

        {/* 日期格子 */}
        <div className="grid grid-cols-7 gap-1">
          {calendarData.map((item, index) => (
            <button
              key={index}
              onClick={() => item.entry && setSelectedDate(item.date === selectedDate ? null : item.date)}
              disabled={!item.day}
              className={`
                aspect-square rounded-xl flex items-center justify-center relative overflow-hidden
                transition-all duration-200
                ${!item.day ? 'invisible' : ''}
                ${item.isToday && !item.entry ? 'ring-2 ring-amber-400 ring-offset-1' : ''}
                ${selectedDate === item.date ? 'ring-2 ring-neutral-900' : ''}
                ${item.entry ? 'bg-neutral-100' : 'hover:bg-neutral-50'}
              `}
            >
              {item.entry ? (
                <img 
                  src={item.entry.image} 
                  alt=""
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className={`text-sm ${item.isToday ? 'font-bold text-amber-600' : 'text-neutral-700'}`}>
                  {item.day}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* 选中日期的详情 */}
      {selectedDate && (
        <div className="mb-6 animate-in slide-in-from-top-2 duration-300">
          {(() => {
            const entry = entries.find(e => e.date === selectedDate);
            if (!entry) return null;
            return (
              <div className="bg-white rounded-3xl overflow-hidden shadow-lg border border-neutral-100">
                <div className="aspect-video relative">
                  <img 
                    src={entry.image} 
                    alt={entry.theme}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2 py-1 bg-neutral-100 rounded-full text-xs font-medium">
                      {entry.category}
                    </span>
                    <span className="text-xs text-neutral-400">{formatDate(entry.date)}</span>
                  </div>
                  <h3 className="font-semibold text-neutral-900">{entry.theme}</h3>
                  {entry.caption && (
                    <p className="text-neutral-600 text-sm mt-2">{entry.caption}</p>
                  )}
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* 本月照片列表 */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-neutral-900">本月记录</h2>
          <span className="text-sm text-neutral-400">{monthEntries.length} 张</span>
        </div>

        {monthEntries.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-neutral-200">
            <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ImageIcon className="w-7 h-7 text-neutral-400" />
            </div>
            <p className="text-neutral-500 font-medium">本月还没有记录</p>
            <p className="text-neutral-400 text-sm mt-1">去今日页面开始第一张吧</p>
          </div>
        ) : (
          <div className="space-y-4">
            {monthEntries.map(entry => (
              <div 
                key={entry.id} 
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-neutral-100 flex"
              >
                <div className="w-24 h-24 shrink-0">
                  <img 
                    src={entry.image} 
                    alt={entry.theme}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 p-4 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs text-neutral-400">{formatDate(entry.date)}</span>
                    <span className="px-2 py-0.5 bg-neutral-100 rounded text-xs">{entry.category}</span>
                  </div>
                  <h3 className="font-medium text-neutral-900 text-sm">{entry.theme}</h3>
                  {entry.caption && (
                    <p className="text-neutral-500 text-xs mt-1 line-clamp-1">{entry.caption}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MonthView;

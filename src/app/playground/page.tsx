import PlaygroundToolbar from '@/components/playground/PlaygroundToolbar';
import Toolbox from '@/components/playground/Toolbox';
import Canvas from '@/components/playground/Canvas';
import SmartSuggestions from '@/components/playground/SmartSuggestions';

export default function PlaygroundPlatform() {
  return (
    <div className="flex flex-col bg-gray-50 h-[calc(100vh-80px-40px)] min-h-[600px] border-b border-gray-200">
      {/* 80px MainHeader + 40px TopUtilityBar = 120px offset */}
      <PlaygroundToolbar />
      <div className="flex flex-1 overflow-hidden">
        <Toolbox />
        <Canvas />
        <SmartSuggestions />
      </div>
    </div>
  );
}

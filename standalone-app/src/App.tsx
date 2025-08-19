import { useState } from 'react'

type Timeframe = "5s" | "15s" | "1min" | "15min"

interface Prediction {
  direction: "UP" | "DOWN"
  accuracy: number
  strength: string
  icon: string
  color: string
  bgColor: string
  borderColor: string
}

function TimeframeSelector({ selectedTimeframe, onTimeframeChange }: {
  selectedTimeframe: Timeframe
  onTimeframeChange: (timeframe: Timeframe) => void
}) {
  const timeframes: { value: Timeframe; label: string }[] = [
    { value: "5s", label: "5с" },
    { value: "15s", label: "15с" },
    { value: "1min", label: "1мин" },
    { value: "15min", label: "15мин" }
  ]

  return (
    <div className="bg-gray-800 rounded-2xl p-4 border border-gray-700">
      <h3 className="text-sm font-semibold text-gray-400 mb-3 flex items-center">
        <i className="fas fa-clock mr-2"></i>
        Временной интервал
      </h3>
      <div className="grid grid-cols-4 gap-2">
        {timeframes.map((timeframe) => (
          <button
            key={timeframe.value}
            onClick={() => onTimeframeChange(timeframe.value)}
            className={`rounded-xl py-3 px-2 text-sm font-medium transition-all duration-200 ${
              selectedTimeframe === timeframe.value
                ? "bg-blue-600/20 border border-blue-500 text-blue-400"
                : "bg-gray-700 hover:bg-blue-600/20 border border-gray-700 hover:border-blue-500"
            }`}
          >
            {timeframe.label}
          </button>
        ))}
      </div>
    </div>
  )
}

function CurrencyPairSelector({ selectedPair, onPairChange }: {
  selectedPair: string
  onPairChange: (pair: string) => void
}) {
  const currencyPairs = [
    "EUR/USD", "GBP/USD", "USD/JPY", "USD/CHF", "AUD/USD",
    "USD/CAD", "NZD/USD", "EUR/GBP", "EUR/JPY", "GBP/JPY",
    "CHF/JPY", "EUR/AUD", "GBP/AUD", "AUD/JPY", "EUR/CAD",
    "GBP/CAD", "CAD/JPY", "EUR/CHF", "GBP/CHF", "AUD/CAD"
  ]

  return (
    <div className="bg-gray-800 rounded-2xl p-4 border border-gray-700">
      <h3 className="text-sm font-semibold text-gray-400 mb-3 flex items-center">
        <i className="fas fa-coins mr-2"></i>
        Валютная пара
      </h3>
      <div className="relative">
        <select
          value={selectedPair}
          onChange={(e) => onPairChange(e.target.value)}
          className="w-full bg-gray-700 border border-gray-700 rounded-xl py-3 px-4 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none appearance-none"
        >
          {currencyPairs.map((pair) => (
            <option key={pair} value={pair}>
              {pair}
            </option>
          ))}
        </select>
        <i className="fas fa-chevron-down absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"></i>
      </div>
    </div>
  )
}

function ImageUpload({ uploadedImage, onImageUpload }: {
  uploadedImage: File | null
  onImageUpload: (file: File | null) => void
}) {
  const handleFileSelect = (file: File) => {
    if (file.size > 10 * 1024 * 1024) {
      alert("Файл слишком большой. Максимальный размер: 10MB")
      return
    }

    if (!file.type.startsWith("image/")) {
      alert("Пожалуйста, выберите изображение")
      return
    }

    onImageUpload(file)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleFileSelect(file)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.currentTarget.classList.add("border-blue-500")
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    e.currentTarget.classList.remove("border-blue-500")
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.currentTarget.classList.remove("border-blue-500")
    
    const file = e.dataTransfer.files[0]
    if (file) {
      handleFileSelect(file)
    }
  }

  return (
    <div className="bg-gray-800 rounded-2xl p-4 border border-gray-700">
      <h3 className="text-sm font-semibold text-gray-400 mb-3 flex items-center">
        <i className="fas fa-image mr-2"></i>
        Загрузка изображения для анализа
      </h3>
      
      <div
        onClick={() => !uploadedImage && document.getElementById('file-input')?.click()}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className="relative border-2 border-dashed border-gray-700 rounded-xl p-6 text-center hover:border-blue-500/50 transition-colors duration-200 cursor-pointer"
      >
        <input
          id="file-input"
          type="file"
          accept="image/*"
          onChange={handleInputChange}
          className="hidden"
        />
        
        {!uploadedImage ? (
          <div className="space-y-3">
            <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center mx-auto">
              <i className="fas fa-cloud-upload-alt text-gray-400 text-xl"></i>
            </div>
            <div>
              <p className="text-white font-medium">Нажмите для загрузки</p>
              <p className="text-gray-400 text-sm">или перетащите изображение сюда</p>
            </div>
            <p className="text-xs text-gray-400">PNG, JPG до 10MB</p>
          </div>
        ) : (
          <div className="space-y-3">
            <img
              src={URL.createObjectURL(uploadedImage)}
              alt="Uploaded preview"
              className="max-w-full h-32 object-cover rounded-lg mx-auto"
            />
            <button
              onClick={(e) => {
                e.stopPropagation()
                onImageUpload(null)
              }}
              className="text-red-400 text-sm hover:underline"
            >
              <i className="fas fa-trash mr-1"></i>
              Удалить изображение
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

function PredictionResult({ prediction, selectedPair, selectedTimeframe, onNewAnalysis }: {
  prediction: Prediction
  selectedPair: string
  selectedTimeframe: Timeframe
  onNewAnalysis: () => void
}) {
  return (
    <div className={`bg-gray-800 rounded-2xl p-6 border border-gray-700 ${prediction.bgColor} ${prediction.borderColor}`}>
      <h3 className="text-sm font-semibold text-gray-400 mb-4 flex items-center">
        <i className="fas fa-brain mr-2"></i>
        Результат анализа
      </h3>
      
      <div className="text-center space-y-4">
        <div className="space-y-2">
          <div className="text-6xl font-bold mb-2">
            <span>{prediction.icon}</span>
          </div>
          <div className={`text-2xl font-bold ${prediction.color}`}>
            {prediction.direction}
          </div>
          <div className="text-gray-400">
            <span>{selectedPair}</span> • <span>{selectedTimeframe}</span>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 mt-6">
          <div className="bg-gray-700 rounded-xl p-3 text-center">
            <div className="text-gray-400 text-xs font-medium">Точность</div>
            <div className="text-lg font-bold mt-1">
              {prediction.accuracy}%
            </div>
          </div>
          <div className="bg-gray-700 rounded-xl p-3 text-center">
            <div className="text-gray-400 text-xs font-medium">Сила сигнала</div>
            <div className="text-lg font-bold mt-1">
              {prediction.strength}
            </div>
          </div>
        </div>
        
        <button
          onClick={onNewAnalysis}
          className="w-full mt-4 bg-gray-700 hover:bg-gray-600 rounded-xl py-3 px-4 text-gray-400 hover:text-white transition-colors duration-200"
        >
          <i className="fas fa-redo mr-2"></i>
          Новый анализ
        </button>
      </div>
    </div>
  )
}

function App() {
  const [selectedTimeframe, setSelectedTimeframe] = useState<Timeframe>("1min")
  const [selectedPair, setSelectedPair] = useState<string>("EUR/USD")
  const [uploadedImage, setUploadedImage] = useState<File | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [prediction, setPrediction] = useState<Prediction | null>(null)

  const handleAnalyze = async () => {
    if (!uploadedImage) {
      alert("Пожалуйста, загрузите изображение для анализа")
      return
    }

    setIsAnalyzing(true)
    
    // Simulate analysis delay
    await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 1000))

    // Generate random prediction
    const directions = [
      { 
        value: "UP" as const, 
        icon: "📈", 
        color: "text-green-400",
        bgColor: "bg-green-600/20",
        borderColor: "border-green-500"
      },
      { 
        value: "DOWN" as const, 
        icon: "📉", 
        color: "text-red-400",
        bgColor: "bg-red-600/20",
        borderColor: "border-red-500"
      }
    ]

    const randomDirection = directions[Math.floor(Math.random() * directions.length)]
    const accuracy = Math.floor(Math.random() * 20) + 75 // 75-95%
    const strengths = ["Низкая", "Средняя", "Высокая"]
    const randomStrength = strengths[Math.floor(Math.random() * strengths.length)]

    const newPrediction: Prediction = {
      direction: randomDirection.value,
      accuracy: accuracy,
      strength: randomStrength,
      icon: randomDirection.icon,
      color: randomDirection.color,
      bgColor: randomDirection.bgColor,
      borderColor: randomDirection.borderColor
    }

    setPrediction(newPrediction)
    setIsAnalyzing(false)
  }

  const handleNewAnalysis = () => {
    setPrediction(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-gray-900/95 backdrop-blur-sm border-b border-gray-700">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-green-400 rounded-lg flex items-center justify-center">
                <i className="fas fa-chart-line text-white text-sm"></i>
              </div>
              <h1 className="text-xl font-bold text-white">Binary Analyzer</h1>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-400">Online</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 py-6 space-y-6">
        <TimeframeSelector 
          selectedTimeframe={selectedTimeframe}
          onTimeframeChange={setSelectedTimeframe}
        />

        <CurrencyPairSelector 
          selectedPair={selectedPair}
          onPairChange={setSelectedPair}
        />

        <ImageUpload 
          uploadedImage={uploadedImage}
          onImageUpload={setUploadedImage}
        />

        {/* Analyze Button */}
        <div className="sticky bottom-4">
          <button 
            onClick={handleAnalyze}
            disabled={!uploadedImage || isAnalyzing}
            className="w-full bg-gradient-to-r from-blue-500 to-green-400 hover:from-blue-600 hover:to-green-500 disabled:from-gray-500 disabled:to-gray-600 rounded-2xl py-4 px-6 font-bold text-lg transition-all duration-200 shadow-lg disabled:cursor-not-allowed text-white"
          >
            {isAnalyzing ? (
              <span>
                <i className="fas fa-spinner fa-spin mr-2"></i>
                Анализируем...
              </span>
            ) : (
              <span>
                <i className="fas fa-chart-line mr-2"></i>
                Анализировать
              </span>
            )}
          </button>
        </div>

        {prediction && (
          <PredictionResult 
            prediction={prediction}
            selectedPair={selectedPair}
            selectedTimeframe={selectedTimeframe}
            onNewAnalysis={handleNewAnalysis}
          />
        )}
      </main>
    </div>
  )
}

export default App
import { guideSteps } from '../data/guide.js'
import '../styles/Guide.css'

// 이용 안내: 골라 담기 → 결제하기 → 받아 보기
function Guide() {
  return (
    <section className="guide" aria-labelledby="guide-title">
      <div className="guide-inner">
        <h2 id="guide-title" className="guide-title">
          이용 안내
        </h2>

        <ol className="guide-list">
          {guideSteps.map((step, index) => (
            <li key={step.title} className="guide-step">
              <span className="guide-number" aria-hidden="true">
                {index + 1}
              </span>
              <div>
                <h3 className="guide-step-title">{step.title}</h3>
                <p className="guide-step-desc">{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Guide

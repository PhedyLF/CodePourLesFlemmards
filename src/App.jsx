
import React, {useState, useEffect} from 'react';
import {loadStripe} from '@stripe/stripe-js';

const THEME = 'CodePourLesFlemmards';

// Small bank of questions will be loaded from questions_bank.json (fetched)
function App(){
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [score, setScore] = useState(0);
  const [isPremium, setIsPremium] = useState(false);

  useEffect(()=>{
    fetch('/questions_bank.json').then(r=>r.json()).then(data=>setQuestions(data));
  },[]);

  const current = questions[index];

  const handleChoice = (i) => {
    if(showAnswer) return;
    setSelected(i);
    const correct = current.a;
    setShowAnswer(true);
    if(i===correct) setScore(s=>s+1);
  };

  const next = () => {
    setIndex(i=> Math.min(i+1, questions.length-1));
    setSelected(null);
    setShowAnswer(false);
  };

  // Stripe Checkout (client) - calls serverless endpoint
  const startCheckout = async (priceId) => {
    try{
      const resp = await fetch('/api/create-checkout-session', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ priceId })
      });
      const data = await resp.json();
      if(data.url) window.location = data.url;
      else alert('Erreur création session');
    }catch(e){ alert('Erreur réseau'); }
  };

  return (
    <div className="container">
      <div className="header">
        <div className="logo">CF</div>
        <div>
          <h1 style={{margin:0}}>CodePourLesFlemmards</h1>
          <div className="small">Apprends le code en t'amusant — QCM, jeux, et mode Premium</div>
        </div>
        <div style={{marginLeft:'auto'}}>
          <button className="btn" onClick={()=>startCheckout('PRICE_ID_PREMIUM')}>Devenir Premium</button>
        </div>
      </div>

      <div style={{height:10}}></div>

      <div className="card">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div className="small">Score: {score}/{questions.length}</div>
          <div className="small">{isPremium ? 'Premium' : 'Gratuit'}</div>
        </div>

        {!current ? <div className="question">Chargement...</div> : (
          <div>
            <div className="question"><strong>Q{index+1}</strong> {current.q}</div>
            <div>
              {current.choices.map((c, i)=>{
                const cls = 'choice' + (showAnswer ? (i===current.a ? ' correct' : (selected===i ? ' wrong' : '')) : '');
                return <div key={i} className={cls} onClick={()=>handleChoice(i)}>{c}</div>
              })}
            </div>

            {showAnswer && <div className="small" style={{marginTop:8}}><strong>Explication:</strong> {current.exp}</div>}

            <div style={{marginTop:12}}>
              <button className="btn" onClick={next}>Suivant</button>
              <a style={{marginLeft:12,color:'#9fb7ff'}} href="/pdfs/Pack_Revision_Code_QCM_full.pdf" target="_blank">Télécharger pack gratuit</a>
            </div>
          </div>
        )}
      </div>

      <div style={{height:20}}></div>

      <div className="card small">
        <!-- ADSENSE_PLACEHOLDER_SIDEBAR -->
        <div style={{marginBottom:8}}><strong>Pack premium :</strong> Plus de questions, historique, PDF complet.</div>
        <div>- Achat unique PDF: <button className="btn" onClick={()=>startCheckout('PRICE_ID_PDF')}>Acheter le Pack</button></div>
      </div>

      <footer style={{marginTop:20,color:'#9fb7ff'}} className="small">© CodePourLesFlemmards</footer>
    </div>
  );
}

export default App;

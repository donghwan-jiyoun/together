import "./Wedding.scss";

export default function Wedding() {
  return (
    <section className="wedding">
      <div className='box'>
        <div className='top'>DONGHWAN & JIYOUN
          <img src={process.env.PUBLIC_URL + '/mini.PNG'} className='mini' alt='' />
        </div>
        <p>    저희 두 사람의 시작을<br />
         따뜻하게 축복해 주셔서 다시 한 번 감사드립니다. <br /><br />신랑 <span>동환</span> <br /> 신부 <span>지윤</span></p>
      </div>
    </section>
  );
}

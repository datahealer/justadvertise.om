/** Loading animation shown until `script.js` clears the `is-loading` state. */
export default function Preloader() {
  return (
    <div className="preloader is-loading">
      <div className="preloader-inner">
        <div className="preloader-ball-wrap">
          <div className="preloader-ball-inner-wrap">
            <div className="preloader-ball-inner">
              <div className="preloader-ball"></div>
            </div>
            <div className="preloader-ball-shadow"></div>
          </div>
          <div id="weave-anim" className="preloader-text">
            Loading...
          </div>
        </div>
      </div>
      <div className="preloader-overlay"></div>
    </div>
  );
}

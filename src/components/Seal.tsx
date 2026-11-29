import { firm } from '../data/site'

export function Seal() {
  return (
    <div className="seal" aria-hidden="true">
      <div className="seal__plate">
        <span className="seal__corner seal__corner--tl" />
        <span className="seal__corner seal__corner--tr" />
        <span className="seal__corner seal__corner--bl" />
        <span className="seal__corner seal__corner--br" />

        <div className="seal__body">
          <div className="seal__mono">
            M<span className="seal__amp">&amp;</span>S
          </div>
          <span className="seal__rule" />
          <p className="seal__words">Chartered Accountants</p>
          <p className="seal__place">Bahu Plaza · Jammu</p>
        </div>

        <div className="seal__foot">
          <span>
            FRN
            <b>{firm.frn}</b>
          </span>
          <span className="seal__foot-div" aria-hidden="true" />
          <span>
            M.No.
            <b>{firm.membershipNo}</b>
          </span>
        </div>
      </div>
    </div>
  )
}

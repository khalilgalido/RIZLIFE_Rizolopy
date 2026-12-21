export function Quick() {
  return (
    <div className="quick">
      <div className="lab">Quick Reference</div>
      <h2>The Rules at a Glance</h2>
      <ul>
        <li>
          <b>Turn:</b> roll two dice and move that many spaces clockwise. Doubles are not special.
        </li>
        <li>
          <b>START:</b> passing or landing on it pays ₱200.
        </li>
        <li>
          <b>Unowned property:</b> buy it for its price or skip it. There are no auctions.
        </li>
        <li>
          <b>Owned property:</b> pay the owner rent, about a tenth of the price rounded to the nearest ₱5.
          Rent doubles if the owner holds the whole color group.
        </li>
        <li>
          <b>NOLI / FILI:</b> draw a card and follow it at once. NOLI pays you; FILI costs you.
        </li>
        <li>
          <b>Quiz:</b> the Rizal Quiz button (once per turn) and the Quiz Corner pay ₱50 for a correct answer,
          with no penalty for a wrong one.
        </li>
        <li>
          <b>Dapitan Exile and Café Rest:</b> nothing happens.
        </li>
        <li>
          <b>Bankruptcy:</b> money below ₱0 puts you out and your properties become unowned.
        </li>
        <li>
          <b>Winning:</b> last player standing, or the highest net worth (cash plus the price of owned
          properties) when the game ends.
        </li>
      </ul>
    </div>
  );
}

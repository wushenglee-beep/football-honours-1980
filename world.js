// Men's World Cup winners. The 1950 entry is the decisive final-group match.
// Historical lineups from 1970–2022 were cross-checked with the Fjelstul World Cup Database.
// https://github.com/jfjelstul/worldcup/blob/master/data-csv/player_appearances.csv
const wcBrazilFinalsSource = 'https://www.fifa.com/pt/tournaments/mens/worldcup/canadamexicousa2026/articles/historia-brasil-finais-copa-mundo-fifa';
const worldFinals = [
  [1930, 'https://www.rsssf.org/tables/30full.html#final', ['Enrique Ballestrero', 'Ernesto Mascheroni', 'José Nasazzi', 'José Leandro Andrade', 'Lorenzo Fernández', 'Álvaro Gestido', 'Pablo Dorado', 'Héctor Scarone', 'Héctor Castro', 'Pedro Cea', 'Santos Iriarte']],
  [1934, 'https://datencenter.dfb.de/en/data-center/fifa-world-cup/1934-in-italy/final/italy-czechoslovakia-136811', ['Gianpiero Combi', 'Eraldo Monzeglio', 'Luigi Allemandi', 'Attilio Ferraris', 'Luis Monti', 'Luigi Bertolini', 'Enrique Guaita', 'Giuseppe Meazza', 'Angelo Schiavio', 'Giovanni Ferrari', 'Raimundo Orsi']],
  [1938, 'https://www.rsssf.org/tables/38full.html#final', ['Aldo Olivieri', 'Alfredo Foni', 'Pietro Rava', 'Pietro Serantoni', 'Michele Andreolo', 'Ugo Locatelli', 'Amedeo Biavati', 'Giuseppe Meazza', 'Silvio Piola', 'Giovanni Ferrari', 'Gino Colaussi']],
  [1950, 'https://www.rsssf.org/tables/50full.html', ['Roque Máspoli', 'Matías González', 'Eusebio Tejera', 'Schubert Gambetta', 'Obdulio Varela', 'Víctor Rodríguez Andrade', 'Alcides Ghiggia', 'Julio Pérez', 'Óscar Míguez', 'Juan Alberto Schiaffino', 'Rubén Morán']],
  [1954, 'https://datencenter.dfb.de/datencenter/weltmeisterschaft/1954-in-der-schweiz/finale/deutschland-ungarn-136877', ['Toni Turek', 'Werner Kohlmeyer', 'Werner Liebrich', 'Josef Posipal', 'Horst Eckel', 'Karl Mai', 'Fritz Walter', 'Max Morlock', 'Helmut Rahn', 'Hans Schäfer', 'Ottmar Walter']],
  [1958, wcBrazilFinalsSource, ['Gilmar', 'Djalma Santos', 'Hilderaldo Bellini', 'Orlando Peçanha', 'Nílton Santos', 'Zito', 'Didi', 'Garrincha', 'Vavá', 'Pelé', 'Mário Zagallo']],
  [1962, wcBrazilFinalsSource, ['Gilmar', 'Djalma Santos', 'Mauro Ramos', 'Zózimo', 'Nílton Santos', 'Zito', 'Didi', 'Garrincha', 'Vavá', 'Amarildo', 'Mário Zagallo']],
  [1966, 'https://www.thefa.com/news/2014/Jul/29/england-west-germany-world-cup-final-1966-4-2', ['Gordon Banks', 'George Cohen', 'Ray Wilson', 'Nobby Stiles', 'Jack Charlton', 'Bobby Moore', 'Alan Ball', 'Bobby Charlton', 'Geoff Hurst', 'Martin Peters', 'Roger Hunt']],
  [1970, wcBrazilFinalsSource, ['Félix', 'Brito', 'Wilson Piazza', 'Carlos Alberto Torres', 'Clodoaldo', 'Jairzinho', 'Gérson', 'Tostão', 'Pelé', 'Rivellino', 'Everaldo']],
  [1974, 'https://datencenter.dfb.de/datencenter/weltmeisterschaft/1974-in-deutschland/finale/niederlande-deutschland-137046', ['Sepp Maier', 'Berti Vogts', 'Paul Breitner', 'Hans-Georg Schwarzenbeck', 'Franz Beckenbauer', 'Jürgen Grabowski', 'Wolfgang Overath', 'Gerd Müller', 'Uli Hoeneß', 'Rainer Bonhof', 'Bernd Hölzenbein']],
  [1978, 'https://datencenter.dfb.de/en/data-center/fifa-world-cup/1978-in-argentina/final/137084', ['Osvaldo Ardiles', 'Daniel Bertoni', 'Ubaldo Fillol', 'Américo Gallego', 'Luis Galván', 'Mario Kempes', 'Leopoldo Luque', 'Jorge Olguín', 'Oscar Ortiz', 'Daniel Passarella', 'Alberto Tarantini']],
  [1982, 'https://datencenter.dfb.de/datencenter/weltmeisterschaft/1982-in-spanien/finale/italien-deutschland-137136', ['Dino Zoff', 'Giuseppe Bergomi', 'Antonio Cabrini', 'Fulvio Collovati', 'Claudio Gentile', 'Gaetano Scirea', 'Gabriele Oriali', 'Marco Tardelli', 'Bruno Conti', 'Francesco Graziani', 'Paolo Rossi']],
  [1986, 'https://datencenter.dfb.de/datencenter/weltmeisterschaft/1986-in-mexiko/finale/argentinien-deutschland-137188', ['Sergio Batista', 'José Luis Brown', 'Jorge Burruchaga', 'José Luis Cuciuffo', 'Diego Maradona', 'Jorge Valdano', 'Héctor Enrique', 'Ricardo Giusti', 'Julio Olarticoechea', 'Nery Pumpido', 'Oscar Ruggeri']],
  [1990, 'https://datencenter.dfb.de/en/data-center/fifa-world-cup/1990-in-italy/final/germany-argentina-137240', ['Bodo Illgner', 'Andreas Brehme', 'Jürgen Kohler', 'Klaus Augenthaler', 'Guido Buchwald', 'Pierre Littbarski', 'Thomas Häßler', 'Rudi Völler', 'Lothar Matthäus', 'Thomas Berthold', 'Jürgen Klinsmann']],
  [1994, wcBrazilFinalsSource, ['Cláudio Taffarel', 'Jorginho (Brazil)', 'Mauro Silva', 'Branco', 'Bebeto', 'Dunga', 'Zinho', 'Romário', 'Aldair', 'Márcio Santos', 'Mazinho']],
  [1998, 'https://datencenter.dfb.de/en/data-center/fifa-world-cup/1998-in-france/final/brazil-france-137356', ['Bixente Lizarazu', 'Youri Djorkaeff', 'Didier Deschamps', 'Marcel Desailly', "Stéphane Guivarc'h", 'Zinedine Zidane', 'Lilian Thuram', 'Fabien Barthez', 'Emmanuel Petit', 'Frank Leboeuf', 'Christian Karembeu']],
  [2002, wcBrazilFinalsSource, ['Marcos', 'Cafu', 'Lúcio', 'Roque Júnior', 'Edmílson', 'Roberto Carlos', 'Gilberto Silva', 'Ronaldo Nazário', 'Rivaldo', 'Ronaldinho', 'Kléberson']],
  [2006, 'https://datencenter.dfb.de/en/data-center/fifa-world-cup/2006-in-germany/final/italy-france-52', ['Gianluigi Buffon', 'Fabio Grosso', 'Fabio Cannavaro', 'Gennaro Gattuso', 'Luca Toni', 'Francesco Totti', 'Mauro Camoranesi', 'Gianluca Zambrotta', 'Simone Perrotta', 'Andrea Pirlo', 'Marco Materazzi']],
  [2010, 'https://datencenter.dfb.de/datencenter/weltmeisterschaft/2010-in-suedafrika/finale/niederlande-spanien-116194', ['Iker Casillas', 'Gerard Piqué', 'Carles Puyol', 'Andrés Iniesta', 'David Villa', 'Xavi Hernández', 'Joan Capdevila', 'Xabi Alonso', 'Sergio Ramos', 'Sergio Busquets', 'Pedro Rodríguez']],
  [2014, 'https://datencenter.dfb.de/datencenter/weltmeisterschaft/2014-in-brasilien/finale/deutschland-argentinien-513339', ['Manuel Neuer', 'Benedikt Höwedes', 'Mats Hummels', 'Bastian Schweinsteiger', 'Mesut Özil', 'Miroslav Klose', 'Thomas Müller', 'Philipp Lahm', 'Toni Kroos', 'Jérôme Boateng', 'Christoph Kramer']],
  [2018, 'https://datencenter.dfb.de/datencenter/weltmeisterschaft/2018-in-russland/finale/sieger-halbfinale-1-sieger-halbfinale-2-2248356', ['Hugo Lloris', 'Benjamin Pavard', 'Raphaël Varane', 'Samuel Umtiti', 'Paul Pogba', 'Antoine Griezmann', 'Olivier Giroud', 'Kylian Mbappé', "N'Golo Kanté", 'Blaise Matuidi', 'Lucas Hernández']],
  [2022, 'https://www.fifatrainingcentre.com/media/native/world-cup-2022/report_128083.pdf#page=2', ['Nicolás Tagliafico', 'Rodrigo De Paul', 'Julián Álvarez', 'Lionel Messi', 'Ángel Di María', 'Cristian Romero', 'Nicolás Otamendi', 'Alexis Mac Allister', 'Emiliano Martínez', 'Enzo Fernández', 'Nahuel Molina']],
  [2026, 'https://rfef.es/en/noticias/Spain-Reigns-Supreme-Once-Again', ['Unai Simón', 'Pedro Porro', 'Pau Cubarsí', 'Aymeric Laporte', 'Marc Cucurella', 'Rodri', 'Fabián Ruiz', 'Dani Olmo', 'Álex Baena', 'Lamine Yamal', 'Mikel Oyarzabal']],
];

const wcAssistSource = 'https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/articles/most-assists-top-assisters';
// FIFA's retrospective series starts in 1966. For 2018 the summary gives only
// the maximum, so the individual leaders are sourced to the detailed table.
const worldAssists = [
  [1966, wcAssistSource, ['Siegfried Held', 'Uwe Seeler']],
  [1970, wcAssistSource, ['Pelé']],
  [1974, wcAssistSource, ['Robert Gadocha']],
  [1978, wcAssistSource, ['Rob Rensenbrink', 'René van de Kerkhof']],
  [1982, wcAssistSource, ['Pierre Littbarski']],
  [1986, wcAssistSource, ['Diego Maradona']],
  [1990, wcAssistSource, ['Andreas Brehme', 'Jozef Chovanec', 'Ľubomír Moravčík']],
  [1994, wcAssistSource, ['Thomas Häßler']],
  [1998, wcAssistSource, ['Dennis Bergkamp', 'Youri Djorkaeff', 'Tahar El Khalej', 'Brian Laudrup', 'Ronaldo Nazário', 'Juan Sebastián Verón']],
  [2002, wcAssistSource, ['Michael Ballack']],
  [2006, wcAssistSource, ['Francesco Totti']],
  [2010, wcAssistSource, ['Kaká', 'Dirk Kuyt', 'Thomas Müller', 'Mesut Özil', 'Bastian Schweinsteiger']],
  [2014, wcAssistSource, ['Juan Cuadrado']],
  [2018, 'https://www.fotmob.com/en-GB/leagues/77/stats/season/9731/players/goal_assist/world-cup', ['Aleksandr Golovin', 'Antoine Griezmann', 'Artem Dzyuba', 'Carlos Sánchez (Uruguay)', 'Eden Hazard', 'Éver Banega', 'James Rodríguez', 'Juan Fernando Quintero', 'Kevin De Bruyne', 'Lionel Messi', 'Lucas Hernández', 'Philippe Coutinho', 'Thomas Meunier', 'Viktor Claesson', 'Wahbi Khazri', 'Youri Tielemans']],
  [2022, wcAssistSource, ['Bruno Fernandes', 'Antoine Griezmann', 'Harry Kane', 'Lionel Messi', 'Ivan Perišić']],
  [2026, wcAssistSource, ['Michael Olise']],
];

const assistTotals = {
  1966: 4, 1970: 6, 1974: 5, 1978: 3,
  1982: 5, 1986: 5, 1990: 3, 1994: 5,
  1998: 3, 2002: 4, 2006: 4, 2010: 3,
  2014: 4, 2018: 2, 2022: 3, 2026: 7,
};

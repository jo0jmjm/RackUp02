export interface GlossaryTerm {
  term: string
  reading: string // hiragana for sort/search
  en?: string    // English equivalent
  category: 'ショット' | '道具' | 'ルール' | 'テーブル' | 'テクニック' | '大会' | 'ポジション'
  definition: string
  related?: string[]
}

export const GLOSSARY: GlossaryTerm[] = [
  // あ行
  { term: '厚い',         reading: 'あつい',     category: 'テクニック', definition: '手球が的球の中心に近い部分に当たること。厚く当てると的球はほぼ直進する。',                                    related: ['薄い', '厚み'] },
  { term: '厚み',         reading: 'あつみ',     category: 'テクニック', definition: '手球が的球に当たる割合（接触面積）のこと。全体の半分に当たれば「2分の1の厚み」と表現する。',               related: ['厚い', '薄い'] },
  { term: 'アドレス',     reading: 'あどれす',   en: 'Address',       category: 'テクニック', definition: 'ショット前に構えを定めてキューを構えた状態。正確なアドレスが安定したショットの基本。' },
  { term: 'イングリッシュ', reading: 'いんぐりっしゅ', en: 'English',  category: 'テクニック', definition: '手球に左右の回転をかけること。ヒネリとも言う。クッションの跳ね返りを操作するのに使用。',    related: ['ヒネリ', '順ヒネリ', '逆ヒネリ'] },
  { term: 'イメージボール', reading: 'いめーじぼーる', en: 'Image Ball', category: 'テクニック', definition: '的球を入れるための手球のコンタクトポイントを視覚化した仮想の球のこと。エイミングに使う。' },
  { term: 'イリーガルブレイク', reading: 'いりーがるぶれいく', en: 'Illegal Break', category: 'ルール', definition: 'ブレイクショットが規定を満たしていない違反ブレイク。通常ブレイクのやり直しか相手ブレイクとなる。' },
  { term: '押し球',       reading: 'おしだま',   category: 'ショット', definition: '手球の上部を撞いて前進回転をかけるショット。フォローショットともいう。的球をポケットした後、手球が前方に進む。',  related: ['引き球', 'フォローショット'] },
  { term: '押し止め',     reading: 'おしどめ',   category: 'ショット', definition: '押し球と止め球の中間的な撞き方。的球を入れながら手球の動きを最小限に抑えるテクニック。' },
  { term: 'オブジェクトボール', reading: 'おぶじぇくとぼーる', en: 'Object Ball', category: 'ルール', definition: '的球のこと。手球以外の全てのボールを指す場合と、次に入れるべき球を指す場合がある。',            related: ['手球', '的球'] },
  { term: 'オープンブリッジ', reading: 'おーぷんぶりっじ', en: 'Open Bridge', category: 'テクニック', definition: '人差し指と親指でV字を作ってキューを滑らせるブリッジの形。初心者にもやりやすい基本形。',       related: ['スタンダードブリッジ', 'クローズドブリッジ'] },
  // か行
  { term: 'カーブ',       reading: 'かーぶ',     en: 'Curve',         category: 'ショット', definition: '手球に引き球や押し球の回転をかけることで弧を描いて進ませるショット。キューを立てて撞く。' },
  { term: 'キッチン',     reading: 'きっちん',   en: 'Kitchen',       category: 'テーブル', definition: 'ヘッドライン（半台）より後方の区域。ブレイクショットはこの区域内の任意の位置から行う。',            related: ['ヘッドライン', 'ヘッドスポット'] },
  { term: 'キス',         reading: 'きす',       en: 'Kiss',          category: 'テクニック', definition: '手球が的球に当たった後、再び同じ的球に触れること。またはコンビネーションで的球同士が当たること。' },
  { term: 'キュー',       reading: 'きゅー',     en: 'Cue',           category: '道具', definition: 'ビリヤードを行うための棒状の用具。バット、シャフト、タップで構成される。長さは約145〜150cm。',             related: ['シャフト', 'バット', 'タップ'] },
  { term: 'キューボール',  reading: 'きゅーぼーる', en: 'Cue Ball',   category: '道具', definition: '手球のこと。プレイヤーが直接撞く白いボール。' },
  { term: 'キュー切れ',   reading: 'きゅーぎれ', category: 'テクニック', definition: 'キューが手球に当たる瞬間の切れ味・インパクトのこと。キュー切れが良いほど手球にパワーと回転が伝わる。' },
  { term: '逆ヒネリ',     reading: 'ぎゃくひねり', category: 'テクニック', definition: 'クッション後の手球の跳ね返りを内側に向ける（縮める）ための回転。イングリッシュの一種。',                     related: ['順ヒネリ', 'イングリッシュ'] },
  { term: 'クッション',   reading: 'くっしょん',  en: 'Cushion',      category: 'テーブル', definition: 'テーブルの周囲にあるゴム製の帯。球がここに当たって跳ね返る。長クッション（2本）と短クッション（2本）がある。' },
  { term: 'クラスター',   reading: 'くらすたー',  en: 'Cluster',      category: 'ルール', definition: '複数のボールが密集してくっついている状態。セーフティや解消ショットが必要になることが多い。' },
  { term: 'グリップ',     reading: 'ぐりっぷ',   en: 'Grip',          category: 'テクニック', definition: 'キューを持つ手（利き手側）とその持ち方。一般的に指で軽く持ち、力を入れすぎないことが重要。' },
  { term: 'コーナーポケット', reading: 'こーなーぽけっと', en: 'Corner Pocket', category: 'テーブル', definition: 'テーブルの4つの角にあるポケット。サイドポケットよりやや小さいため、難易度が高い場合もある。',  related: ['サイドポケット'] },
  { term: 'コールショット', reading: 'こーるしょっと', en: 'Call Shot', category: 'ルール', definition: '入れる球とポケットを事前に宣言してからショットする方式。宣言した通りにならないと得点にならない。' },
  { term: 'コンビネーションショット', reading: 'こんびねーしょんしょっと', en: 'Combination Shot', category: 'ショット', definition: '手球で的球Aを撞き、Aが的球Bに当たってBをポケットするショット。2クッション以上を使うケースも。' },
  { term: '5-9',          reading: 'ごーきゅー', category: 'ルール', definition: '東日本で広く遊ばれるジャパンナインボールのバリエーション。点球が5番と9番のみ。コーナー1/2点、サイド2/4点。',             related: ['ジャパンナインボール'] },
  // さ行
  { term: 'サイドポケット', reading: 'さいどぽけっと', en: 'Side Pocket', category: 'テーブル', definition: 'テーブルの長辺中央にある2つのポケット。コーナーより大きく入れやすいが、角度が難しいことも多い。',   related: ['コーナーポケット'] },
  { term: 'セーフティ',   reading: 'せーふてぃ',  en: 'Safety',       category: 'テクニック', definition: '相手に難しい配置を残すことを目的としたショット。勝負を有利に進めるための重要な戦術。',               related: ['アンドセーフティ'] },
  { term: 'スクラッチ',   reading: 'すくらっち',  en: 'Scratch',      category: 'ルール', definition: '手球がポケットに落ちてしまうファウル。相手にボールインハンドが与えられることが多い。' },
  { term: 'スタンス',     reading: 'すたんす',    en: 'Stance',       category: 'テクニック', definition: 'ショット時の足の開き方・体の向きのこと。安定したスタンスが正確なストロークの基盤となる。' },
  { term: 'ストップショット', reading: 'すとっぷしょっと', en: 'Stop Shot', category: 'ショット', definition: '的球に当たった後、手球がその場に止まるショット。厚みが半球（50%）のときに手球を芯撞きで撞く。',  related: ['押し球', '引き球'] },
  { term: 'ストローク',   reading: 'すとろーく',  en: 'Stroke',       category: 'テクニック', definition: 'キューを振る動作全体のこと。テイクバック、インパクト、フォロースルーで構成される。' },
  { term: 'スリークッション', reading: 'すりーくっしょん', en: 'Three Cushion', category: 'ルール', definition: '手球がクッションに3回以上当たってから相手の球に当たるカタム（キャロム）ビリヤードのゲーム。' },
  { term: 'センタースポット', reading: 'せんたーすぽっと', en: 'Center Spot', category: 'テーブル', definition: 'テーブル中央の印。ファウル後のボールのリスポット位置として使われることがある。' },
  { term: 'ジャンプショット', reading: 'じゃんぷしょっと', en: 'Jump Shot', category: 'ショット', definition: '手球をテーブル面から浮き上がらせ、障害となっている球を越えて目標球に当てるショット。専用キューも存在。' },
  { term: 'ジャパンナインボール', reading: 'じゃぱんないんぼーる', category: 'ルール', definition: '3・5・7・9番が点球となる日本発祥のゲーム。コーナー/サイドで得点が異なる。西日本で特に普及。',            related: ['5-9'] },
  // た行
  { term: '手球',         reading: 'てだま',     en: 'Cue Ball',      category: 'ルール', definition: 'プレイヤーがキューで直接撞く白いボールのこと。英語ではキューボールとも呼ぶ。',                          related: ['的球', 'キューボール'] },
  { term: 'タップ',       reading: 'たっぷ',     en: 'Tip',           category: '道具', definition: 'キューの先端に付いている革製の部品。手球との摩擦を生み出し、回転を伝える役割がある。消耗品。',              related: ['チョーク'] },
  { term: 'チョーク',     reading: 'ちょーく',   en: 'Chalk',         category: '道具', definition: 'タップに塗る青い粉末。タップが手球から滑る（ミスキュー）を防ぐための必需品。ショット前に必ず塗る。',        related: ['タップ', 'ミスキュー'] },
  { term: '的球',         reading: 'まとだま',   en: 'Object Ball',   category: 'ルール', definition: '手球以外の球の総称。または次に入れるべき番号の球を指す場合もある。',                                     related: ['手球'] },
  { term: 'ダイヤモンド', reading: 'だいやもんど', en: 'Diamond',     category: 'テーブル', definition: 'テーブルのレールに等間隔で付けられた丸い目印。バンクショットのシステム計算に使用する。' },
  { term: 'ダブルヒット',  reading: 'だぶるひっと', en: 'Double Hit',  category: 'ルール', definition: '1回のショットでタップが手球に2回触れてしまうファウル。特にフローズン状態の球を撞く際に起きやすい。' },
  { term: '出し',         reading: 'だし',       category: 'テクニック', definition: '的球をポケットした後に手球を次のショットに最適な位置に持っていくポジションプレーのこと。' },
  { term: 'ドローショット', reading: 'どろーしょっと', en: 'Draw Shot', category: 'ショット', definition: '引き球とも言う。手球の下部を撞いて後退回転をかけ、的球に当たった後手球が引き戻るショット。',         related: ['引き球', '押し球'] },
  { term: '取り切り',     reading: 'とりきり',   category: 'テクニック', definition: '一度のターンで残り全ての球を入れ、ゲームを勝利で終わらせること。マスワリとも呼ばれる（9ボールの場合）。',              related: ['マスワリ', 'ランアウト'] },
  // な行
  { term: '入れ',         reading: 'にゅう',     category: 'テクニック', definition: '的球をポケットに入れること・入れる技術のこと。「入れ強し」などと表現することも。' },
  { term: 'ノーヒット',   reading: 'のーひっと',  en: 'No Hit',       category: 'ルール', definition: '手球がまず最小番号の的球に当たらないファウル。ボールインハンドが相手に与えられる。' },
  { term: 'ノークッション', reading: 'のーくっしょん', en: 'No Cushion', category: 'ルール', definition: '手球が的球に当たった後、手球も的球もクッションに届かないファウル。5-9でのファウルの一種。' },
  // は行
  { term: '引き球',       reading: 'ひきだま',   en: 'Draw',          category: 'ショット', definition: '手球の下部を撞いて後退回転をかけるショット。ドローショットとも言う。的球に当たった後に手球が引き戻る。',  related: ['押し球', 'ドローショット'] },
  { term: 'ヒネリ',       reading: 'ひねり',     en: 'Spin / English', category: 'テクニック', definition: '手球に左右の横回転をかけること。順ヒネリと逆ヒネリがあり、クッション後の手球の進路を変える。',          related: ['順ヒネリ', '逆ヒネリ', 'イングリッシュ'] },
  { term: 'ブリッジ',     reading: 'ぶりっじ',   en: 'Bridge',        category: 'テクニック', definition: 'キューを支える手（非利き手）の形のこと。オープンブリッジ、クローズドブリッジなど種類がある。',             related: ['オープンブリッジ', 'スタンダードブリッジ'] },
  { term: 'ブレイク',     reading: 'ぶれいく',   en: 'Break',         category: 'ショット', definition: 'ゲームの最初に行うショット。ラックに組まれた球に手球を当てて散らすことで試合が始まる。' },
  { term: 'ブレイクアンドランアウト', reading: 'ぶれいくあんどらんあうと', en: 'Break and Run Out', category: 'テクニック', definition: 'ブレイクショットから一度もターンを渡さず全球を取り切ること。マスワリ（9ボール）ともいう。', related: ['マスワリ'] },
  { term: 'ファウル',     reading: 'ふぁうる',   en: 'Foul',          category: 'ルール', definition: 'ルール違反のこと。ノーヒット・スクラッチ・球触り・二度撞き・球場外などが代表的なファウル。' },
  { term: 'フォロースルー', reading: 'ふぉろーするー', en: 'Follow Through', category: 'テクニック', definition: 'インパクト後もキューを前方に振り続ける動作。正確なストロークには欠かせない要素。' },
  { term: 'フォローショット', reading: 'ふぉろーしょっと', en: 'Follow Shot', category: 'ショット', definition: '押し球のこと。手球の上部を撞いて前進回転をかけ、的球に当たった後も手球が前に進むショット。', related: ['押し球'] },
  { term: 'フットスポット', reading: 'ふっとすぽっと', en: 'Foot Spot',  category: 'テーブル', definition: 'ラックの頂点を置く位置。テーブルの横幅中央で、長さの4分の1のあたり（ブレイクする側からみて）の印。' },
  { term: 'プッシュアウト', reading: 'ぷっしゅあうと', en: 'Push Out',  category: 'ルール', definition: '9ボール・10ボールで使えるルール。ブレイク直後に1度だけ手球を自由な位置に動かせる。相手はパスか受け取りを選択できる。' },
  { term: 'フリ',         reading: 'ふり',       category: 'テクニック', definition: '手球と的球とポケットが成す角度（フリの角度）のこと。フリがあると手球がポケット後にスピンして動く。',                   related: ['出し'] },
  { term: 'フローズン',   reading: 'ふろーずん',  en: 'Frozen',       category: 'ルール', definition: 'ボールがクッションや他のボールに接触している（くっついている）状態。特殊なルールが適用されることも。' },
  { term: 'フロック',     reading: 'ふろっく',    en: 'Fluke',        category: 'テクニック', definition: '狙っていないのに偶然入ること。「フロックで入った」などと使う。誘発されたフロックはルール上問題ない。' },
  { term: '分離角',       reading: 'ぶんりかく',  category: 'テクニック', definition: '手球が的球に当たった後、手球と的球が分かれていく角度のこと。厚みによって変化し、ポジションプレーに重要。' },
  { term: 'ボールインハンド', reading: 'ぼーるいんはんど', en: 'Ball in Hand', category: 'ルール', definition: 'ファウル後に相手に与えられる権利。相手は手球をテーブル上の任意の場所に置いてショットできる。' },
  { term: 'ポジション',   reading: 'ぽじしょん',  en: 'Position',     category: 'テクニック', definition: 'ショット後の手球の位置のこと。次の球を入れやすい位置に手球を持っていくことを「ポジションを取る」という。', related: ['出し'] },
  { term: 'ポジションプレー', reading: 'ぽじしょんぷれー', en: 'Position Play', category: 'テクニック', definition: '連続してショットできるように手球の位置を計算しながら球を入れていく技術。上達の鍵となるプレー。' },
  // ま行
  { term: 'マスワリ',     reading: 'ますわり',    category: 'テクニック', definition: 'ブレイクから一度もターンを渡さず全球を取り切ること（主に9ボール）。英語ではブレイクアンドランアウト。',                related: ['ブレイクアンドランアウト', 'ランアウト'] },
  { term: 'マッセ',       reading: 'まっせ',      en: 'Massé',        category: 'ショット', definition: 'キューを立てて（垂直に近い角度で）強く撞き、手球を曲げて進ませる高度なショット。' },
  { term: '見越し',       reading: 'みこし',      category: 'テクニック', definition: '手球にヒネリをかけると的球への当たり方がずれる現象（スクリュー効果）のこと。ヒネリをかける場合は見越しを考慮して狙いを修正する必要がある。', related: ['ヒネリ'] },
  { term: 'ミスキュー',   reading: 'みすきゅー',  en: 'Miscue',       category: 'テクニック', definition: 'タップが手球から滑ってしまうこと。チョークを適切に塗ることで予防できる。',                              related: ['チョーク', 'タップ'] },
  { term: 'メカニカルブリッジ', reading: 'めかにかるぶりっじ', en: 'Mechanical Bridge', category: '道具', definition: '手が届かない遠い球を撞く際に使う器具。先端にキューを乗せるV字状の部分がある。レストとも呼ぶ。' },
  // や行
  { term: 'ヤジリ',       reading: 'やじり',      category: 'テクニック', definition: 'ジャンプショットを行う際のキューの先端のこと。または特定の撞き方を指すこともある。' },
  // ら行
  { term: 'ラック',       reading: 'らっく',      en: 'Rack',         category: 'ルール', definition: '的球をゲーム開始時の所定の位置に並べること、またはそのための器具（トライアングルラック等）のこと。' },
  { term: 'ランアウト',   reading: 'らんあうと',   en: 'Run Out',      category: 'テクニック', definition: '一度のターンで残り全ての球を取り切ること。ブレイクからではなくても取り切りをランアウトと言う。',          related: ['マスワリ', '取り切り'] },
  { term: 'レース',       reading: 'れーす',      en: 'Race',         category: '大会', definition: '先に規定本数を勝った方が勝ちという形式。「先5（レース・トゥ・5）」は5本先取すれば勝ち。' },
  { term: 'ローテーション', reading: 'ろーてーしょん', en: 'Rotation',  category: 'ルール', definition: '的球の番号が点数になるゲーム。最小番号に手球を当てる義務があり、先に61点を取れば勝利。',                    related: ['ジャパンナインボール'] },
  // わ行
  { term: 'ワンポケット',  reading: 'わんぽけっと', en: 'One Pocket',  category: 'ルール', definition: '各プレイヤーが専用ポケットに球を先に8個入れた方が勝ちのゲーム。高度な戦略が必要な上級者向け種目。' },
  // 英字
  { term: 'A級',          reading: 'えーきゅう',  category: '大会', definition: 'ビリヤードの実力クラス分けで上位のクラス。C級→B級→A級→SA級の順で上がる。クラスによって大会参加資格が異なる。',           related: ['B級', 'C級', 'SA級'] },
  { term: 'B級',          reading: 'びーきゅう',  category: '大会', definition: 'ビリヤードの実力クラス分けで中上位のクラス。一般的に趣味でしっかり取り組んでいるレベル。' },
  { term: 'C級',          reading: 'しーきゅう',  category: '大会', definition: 'ビリヤードの実力クラス分けで初心者〜初級レベルのクラス。最初はこのクラスからスタートする。' },
  { term: 'SA級',         reading: 'えすえーきゅう', category: '大会', definition: 'A級の上のトップクラス。プロに近い実力を持つアマチュア上位層。' },
  { term: 'ヒルヒル',     reading: 'ひるひる',    en: 'Hill Hill',    category: '大会', definition: '両プレイヤーがあと1本勝てばセット勝利となった状態。マッチポイントのこと。最も緊張する場面。' },
  { term: 'ハイラン',     reading: 'はいらん',    en: 'High Run',     category: 'テクニック', definition: 'ストレートプールなどで一度のターンに取り切った球数の記録のこと。高いほど技術力の高さを示す。' },
  { term: 'ダブルエリミネーション', reading: 'だぶるえりみねーしょん', en: 'Double Elimination', category: '大会', definition: '2回負けると敗退するトーナメント方式。1回負けても敗者ゾーンで続けて戦えるため、実力が発揮しやすい。', related: ['シングルエリミネーション'] },
  { term: 'シングルエリミネーション', reading: 'しんぐるえりみねーしょん', en: 'Single Elimination', category: '大会', definition: '1回負けると敗退するトーナメント方式（一発勝負）。勝者のみが次に進めるシンプルな形式。' },
  { term: 'バンクショット', reading: 'ばんくしょっと', en: 'Bank Shot', category: 'ショット', definition: '的球をクッションに当ててから目標ポケットに入れるショット。バンキングともいう。' },
  { term: 'キャノンショット', reading: 'きゃのんしょっと', en: 'Cannon Shot', category: 'ショット', definition: '手球を使って的球を他の的球に当てるショット。コンビネーションの一種ともいえる。' },
  { term: 'ジョイント',   reading: 'じょいんと',   en: 'Joint',       category: '道具', definition: 'バットとシャフトを繋ぐ部分。素材や径によって打感・シャフトのしなりが変わる。', related: ['シャフト', 'バット'] },
  { term: 'シャフト',     reading: 'しゃふと',     en: 'Shaft',       category: '道具', definition: 'キューのタップ側の部分。太さや材質によって手球への回転の伝わり方が異なる。', related: ['バット', 'タップ'] },
  { term: 'バット',       reading: 'ばっと',       en: 'Butt',        category: '道具', definition: 'キューのグリップ側の部分。ジョイントでシャフトと接続される。' },
  { term: 'ラシャ',       reading: 'らしゃ',       en: 'Cloth',       category: 'テーブル', definition: 'テーブルに張られた緑色または青色のフェルト生地のこと。球の転がり方に影響する。' },
  { term: 'スレート',     reading: 'すれーと',     en: 'Slate',       category: 'テーブル', definition: 'ビリヤードテーブルの台面に使われる平板の石のこと。重く水平が保たれ、球が正確に転がる。' },
  { term: 'アンドセーフティ', reading: 'あんどせーふてぃ', en: 'And Safety', category: 'テクニック', definition: '的球をポケットしながら（入れながら）、相手に難しい配置を残すセーフティのこと。', related: ['セーフティ'] },
  { term: 'ボウラード',   reading: 'ぼうらーど',   en: 'Bowlards',    category: 'ルール', definition: 'ボーリングのフレーム形式でビリヤードをプレーするゲーム。1フレームに10球取り切りでストライクなど。' },
  { term: 'スコンク',     reading: 'すこんく',     en: 'Skunk',       category: '大会', definition: '相手が1本も取れずに試合が終わること。圧倒的な勝利。' },
  { term: '現状ブレイク', reading: 'げんじょうぶれいく', category: 'ルール', definition: 'ジャパン（5-9）でツー出し後、手球が止まった位置からそのまま次ラックのブレイクを行う方式。', related: ['5-9', 'ジャパンナインボール'] },
  { term: 'ツー出し',     reading: 'つーだし',     category: 'ルール', definition: 'ジャパン（5-9）で9番をポケット後、手球をキッチン（ヘッドライン後方）内に止めること。成功すると次ラックのブレイク権を得る。', related: ['5-9'] },
]

// Group by first kana character
export function groupByKana(): Record<string, GlossaryTerm[]> {
  const rows = [
    'あ', 'い', 'う', 'え', 'お',
    'か', 'き', 'く', 'け', 'こ',
    'さ', 'し', 'す', 'せ', 'そ',
    'た', 'ち', 'つ', 'て', 'と',
    'な', 'に', 'ぬ', 'ね', 'の',
    'は', 'ひ', 'ふ', 'へ', 'ほ',
    'ま', 'み', 'む', 'め', 'も',
    'や', 'ゆ', 'よ',
    'ら', 'り', 'る', 'れ', 'ろ',
    'わ',
    'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
    'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W',
  ]

  const result: Record<string, GlossaryTerm[]> = {}
  for (const term of GLOSSARY) {
    const first = term.reading[0].toLowerCase()
    // Find matching row
    const key = rows.find(r => {
      if (r.length === 1 && r >= 'a' && r <= 'z') {
        return first === r.toLowerCase()
      }
      // For Japanese, match same vowel group
      return term.reading.startsWith(r) || term.term.startsWith(r.toUpperCase())
    }) ?? first
    if (!result[key]) result[key] = []
    result[key].push(term)
  }
  return result
}

export const ROW_LABELS: { key: string; label: string }[] = [
  { key: 'あ', label: 'あ行' }, { key: 'か', label: 'か行' }, { key: 'さ', label: 'さ行' },
  { key: 'た', label: 'た行' }, { key: 'な', label: 'な行' }, { key: 'は', label: 'は行' },
  { key: 'ま', label: 'ま行' }, { key: 'や', label: 'や行' }, { key: 'ら', label: 'ら行' },
  { key: 'わ', label: 'わ行' }, { key: 'A', label: 'A-Z / 数字' },
]

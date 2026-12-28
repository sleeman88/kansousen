/* tsshogi 2.3.4 - MIT License - Copyright (c) 2023 Kubo, Ryosuke - https://github.com/sunfish-shogi/tsshogi */
var Shogi = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // ../dl/ahoshogi/package/node_modules/tsshogi/dist/esm/index.mjs
  var index_exports = {};
  __export(index_exports, {
    Board: () => Board,
    Color: () => Color,
    Direction: () => Direction,
    HDirection: () => HDirection,
    Hand: () => Hand,
    InitialPositionSFEN: () => InitialPositionSFEN,
    InitialPositionType: () => InitialPositionType,
    InvalidBoardError: () => InvalidBoardError,
    InvalidDestinationError: () => InvalidDestinationError,
    InvalidHandPieceError: () => InvalidHandPieceError,
    InvalidHandicapError: () => InvalidHandicapError,
    InvalidLineError: () => InvalidLineError,
    InvalidMoveError: () => InvalidMoveError,
    InvalidMoveNumberError: () => InvalidMoveNumberError,
    InvalidPieceNameError: () => InvalidPieceNameError,
    InvalidTurnError: () => InvalidTurnError,
    InvalidUSIError: () => InvalidUSIError,
    JKFColor: () => JKFColor,
    JKFKind: () => JKFKind,
    JKFSpecial: () => JKFSpecial,
    JishogiDeclarationResult: () => JishogiDeclarationResult,
    JishogiDeclarationRule: () => JishogiDeclarationRule,
    KakinokiFormatType: () => KakinokiFormatType,
    Move: () => Move,
    MoveType: () => MoveType,
    Piece: () => Piece,
    PieceNotExistsError: () => PieceNotExistsError,
    PieceType: () => PieceType,
    Position: () => Position,
    Record: () => Record,
    RecordFormatType: () => RecordFormatType,
    RecordMetadata: () => RecordMetadata,
    RecordMetadataKey: () => RecordMetadataKey,
    SpecialMoveType: () => SpecialMoveType,
    Square: () => Square,
    VDirection: () => VDirection,
    anySpecialMove: () => anySpecialMove,
    areSameMoves: () => areSameMoves,
    areSameSpecialMoves: () => areSameSpecialMoves,
    colorToSFEN: () => colorToSFEN,
    countExistingPieces: () => countExistingPieces,
    countJishogiDeclarationPoint: () => countJishogiDeclarationPoint,
    countJishogiPoint: () => countJishogiPoint,
    countNotExistingPieces: () => countNotExistingPieces,
    detectRecordFormat: () => detectRecordFormat,
    directionToDeltaMap: () => directionToDeltaMap,
    directionToHDirection: () => directionToHDirection,
    directionToVDirection: () => directionToVDirection,
    directions: () => directions,
    exportBOD: () => exportBOD,
    exportCSA: () => exportCSA,
    exportJKF: () => exportJKF,
    exportJKFString: () => exportJKFString,
    exportKI2: () => exportKI2,
    exportKIF: () => exportKIF,
    fileToMultiByteChar: () => fileToMultiByteChar,
    formatCSAMove: () => formatCSAMove,
    formatKIFMove: () => formatKIFMove,
    formatMove: () => formatMove,
    formatPV: () => formatPV,
    formatSpecialMove: () => formatSpecialMove,
    getBlackPlayerName: () => getBlackPlayerName,
    getBlackPlayerNamePreferShort: () => getBlackPlayerNamePreferShort,
    getCSASpecialMoveName: () => getCSASpecialMoveName,
    getDirectionModifier: () => getDirectionModifier,
    getNextColorFromUSI: () => getNextColorFromUSI,
    getSpecialMoveByName: () => getSpecialMoveByName,
    getWhitePlayerName: () => getWhitePlayerName,
    getWhitePlayerNamePreferShort: () => getWhitePlayerNamePreferShort,
    handPieceTypes: () => handPieceTypes,
    importCSA: () => importCSA,
    importJKF: () => importJKF,
    importJKFString: () => importJKFString,
    importKI2: () => importKI2,
    importKIF: () => importKIF,
    initialPositionTypeToSFEN: () => initialPositionTypeToSFEN,
    isKnownSpecialMove: () => isKnownSpecialMove,
    isPromotable: () => isPromotable,
    isPromotableRank: () => isPromotableRank,
    isValidSFENColor: () => isValidSFENColor,
    judgeJishogiDeclaration: () => judgeJishogiDeclaration,
    kakinokiToMetadataKey: () => kakinokiToMetadataKey,
    metadataKeyToKakinoki: () => metadataKeyToKakinoki,
    millisecondsToHHMMSS: () => millisecondsToHHMMSS,
    millisecondsToMSS: () => millisecondsToMSS,
    movableDirections: () => movableDirections,
    numberToKanji: () => numberToKanji,
    parseCSAMove: () => parseCSAMove,
    parseMoves: () => parseMoves,
    parsePV: () => parsePV,
    parseSFENColor: () => parseSFENColor,
    parseUSIMove: () => parseUSIMove,
    pieceTypeToSFEN: () => pieceTypeToSFEN,
    pieceTypeToStringForBoard: () => pieceTypeToStringForBoard,
    pieceTypeToStringForMove: () => pieceTypeToStringForMove,
    pieceTypes: () => pieceTypes,
    promotedPieceType: () => promotedPieceType,
    rankToKanji: () => rankToKanji,
    resolveMoveType: () => resolveMoveType,
    reverseColor: () => reverseColor,
    reverseDirection: () => reverseDirection,
    secondsToHHMMSS: () => secondsToHHMMSS,
    secondsToMSS: () => secondsToMSS,
    specialMove: () => specialMove,
    standardPieceName: () => standardPieceName,
    stringToNumber: () => stringToNumber,
    stringToPieceType: () => stringToPieceType,
    unpromotedPieceType: () => unpromotedPieceType,
    vectorToDirectionAndDistance: () => vectorToDirectionAndDistance
  });

  // ../dl/ahoshogi/package/node_modules/tsshogi/dist/esm/helpers/time.mjs
  function millisecondsToHHMMSS(ms) {
    return secondsToHHMMSS(Math.floor(ms / 1e3));
  }
  function millisecondsToMSS(ms) {
    return secondsToMSS(Math.floor(ms / 1e3));
  }
  function secondsToHHMMSS(seconds) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds - h * 3600) / 60);
    const s = seconds % 60;
    return String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }
  function secondsToMSS(seconds) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return String(m).padStart(2, " ") + ":" + String(s).padStart(2, "0");
  }

  // ../dl/ahoshogi/package/node_modules/tsshogi/dist/esm/errors.mjs
  var InvalidPieceNameError = class extends Error {
    data;
    constructor(data) {
      super(`Invalid piece name: ${data}`);
      this.data = data;
      this.name = "InvalidPieceNameError";
    }
  };
  var InvalidTurnError = class extends Error {
    data;
    constructor(data) {
      super(`Invalid turn: ${data}`);
      this.data = data;
      this.name = "InvalidTurnError";
    }
  };
  var InvalidMoveError = class extends Error {
    data;
    constructor(data) {
      super(`Invalid move: ${data}`);
      this.data = data;
      this.name = "InvalidMoveError";
    }
  };
  var InvalidMoveNumberError = class extends Error {
    data;
    constructor(data) {
      super(`Invalid move number: ${data}`);
      this.data = data;
      this.name = "InvalidMoveNumberError";
    }
  };
  var InvalidDestinationError = class extends Error {
    data;
    constructor(data) {
      super(`Invalid destination: ${data}`);
      this.data = data;
      this.name = "InvalidDestinationError";
    }
  };
  var PieceNotExistsError = class extends Error {
    data;
    constructor(data) {
      super(`Piece not exists: ${data}`);
      this.data = data;
      this.name = "PieceNotExistsError";
    }
  };
  var InvalidLineError = class extends Error {
    data;
    constructor(data) {
      super(`Invalid line: ${data}`);
      this.data = data;
      this.name = "InvalidLineError";
    }
  };
  var InvalidHandicapError = class extends Error {
    data;
    constructor(data) {
      super(`Invalid handicap: ${data}`);
      this.data = data;
      this.name = "InvalidHandicapError";
    }
  };
  var InvalidBoardError = class extends Error {
    data;
    constructor(data) {
      super(`Invalid board: ${data}`);
      this.data = data;
      this.name = "InvalidBoardError";
    }
  };
  var InvalidHandPieceError = class extends Error {
    data;
    constructor(data) {
      super(`Invalid hand piece: ${data}`);
      this.data = data;
      this.name = "InvalidHandPieceError";
    }
  };
  var InvalidUSIError = class extends Error {
    data;
    constructor(data) {
      super(`Invalid USI: ${data}`);
      this.data = data;
      this.name = "InvalidUSIError";
    }
  };

  // ../dl/ahoshogi/package/node_modules/tsshogi/dist/esm/color.mjs
  var Color;
  (function(Color2) {
    Color2["BLACK"] = "black";
    Color2["WHITE"] = "white";
  })(Color || (Color = {}));
  function reverseColor(color) {
    return color === Color.BLACK ? Color.WHITE : Color.BLACK;
  }
  function colorToSFEN(color) {
    return color === Color.BLACK ? "b" : "w";
  }
  function isValidSFENColor(sfen) {
    return sfen === "b" || sfen === "w";
  }
  function parseSFENColor(sfen) {
    return sfen === "b" ? Color.BLACK : Color.WHITE;
  }

  // ../dl/ahoshogi/package/node_modules/tsshogi/dist/esm/piece.mjs
  var PieceType;
  (function(PieceType2) {
    PieceType2["PAWN"] = "pawn";
    PieceType2["LANCE"] = "lance";
    PieceType2["KNIGHT"] = "knight";
    PieceType2["SILVER"] = "silver";
    PieceType2["GOLD"] = "gold";
    PieceType2["BISHOP"] = "bishop";
    PieceType2["ROOK"] = "rook";
    PieceType2["KING"] = "king";
    PieceType2["PROM_PAWN"] = "promPawn";
    PieceType2["PROM_LANCE"] = "promLance";
    PieceType2["PROM_KNIGHT"] = "promKnight";
    PieceType2["PROM_SILVER"] = "promSilver";
    PieceType2["HORSE"] = "horse";
    PieceType2["DRAGON"] = "dragon";
  })(PieceType || (PieceType = {}));
  var standardPieceNameMap = {
    pawn: "歩",
    lance: "香",
    knight: "桂",
    silver: "銀",
    gold: "金",
    bishop: "角",
    rook: "飛",
    king: "玉",
    promPawn: "と",
    promLance: "成香",
    promKnight: "成桂",
    promSilver: "成銀",
    horse: "馬",
    dragon: "竜"
  };
  function standardPieceName(type) {
    const val = standardPieceNameMap[type];
    return val || "";
  }
  var pieceTypes = [
    PieceType.PAWN,
    PieceType.LANCE,
    PieceType.KNIGHT,
    PieceType.SILVER,
    PieceType.GOLD,
    PieceType.BISHOP,
    PieceType.ROOK,
    PieceType.KING,
    PieceType.PROM_PAWN,
    PieceType.PROM_LANCE,
    PieceType.PROM_KNIGHT,
    PieceType.PROM_SILVER,
    PieceType.HORSE,
    PieceType.DRAGON
  ];
  var handPieceTypes = [
    PieceType.PAWN,
    PieceType.LANCE,
    PieceType.KNIGHT,
    PieceType.SILVER,
    PieceType.GOLD,
    PieceType.BISHOP,
    PieceType.ROOK
  ];
  var promotable = {
    pawn: true,
    lance: true,
    knight: true,
    silver: true,
    gold: false,
    bishop: true,
    rook: true,
    king: false,
    promPawn: false,
    promLance: false,
    promKnight: false,
    promSilver: false,
    horse: false,
    dragon: false
  };
  function isPromotable(pieceType) {
    return !!promotable[pieceType];
  }
  var promoteMap = {
    pawn: PieceType.PROM_PAWN,
    lance: PieceType.PROM_LANCE,
    knight: PieceType.PROM_KNIGHT,
    silver: PieceType.PROM_SILVER,
    bishop: PieceType.HORSE,
    rook: PieceType.DRAGON
  };
  function promotedPieceType(pieceType) {
    return promoteMap[pieceType] || pieceType;
  }
  var unpromoteMap = {
    promPawn: PieceType.PAWN,
    promLance: PieceType.LANCE,
    promKnight: PieceType.KNIGHT,
    promSilver: PieceType.SILVER,
    horse: PieceType.BISHOP,
    dragon: PieceType.ROOK
  };
  function unpromotedPieceType(pieceType) {
    return unpromoteMap[pieceType] || pieceType;
  }
  var toSFENCharBlack = {
    pawn: "P",
    lance: "L",
    knight: "N",
    silver: "S",
    gold: "G",
    bishop: "B",
    rook: "R",
    king: "K",
    promPawn: "+P",
    promLance: "+L",
    promKnight: "+N",
    promSilver: "+S",
    horse: "+B",
    dragon: "+R"
  };
  function pieceTypeToSFEN(type) {
    return toSFENCharBlack[type];
  }
  var toSFENCharWhite = {
    pawn: "p",
    lance: "l",
    knight: "n",
    silver: "s",
    gold: "g",
    bishop: "b",
    rook: "r",
    king: "k",
    promPawn: "+p",
    promLance: "+l",
    promKnight: "+n",
    promSilver: "+s",
    horse: "+b",
    dragon: "+r"
  };
  var sfenCharToTypeMap = {
    P: PieceType.PAWN,
    L: PieceType.LANCE,
    N: PieceType.KNIGHT,
    S: PieceType.SILVER,
    G: PieceType.GOLD,
    B: PieceType.BISHOP,
    R: PieceType.ROOK,
    K: PieceType.KING,
    "+P": PieceType.PROM_PAWN,
    "+L": PieceType.PROM_LANCE,
    "+N": PieceType.PROM_KNIGHT,
    "+S": PieceType.PROM_SILVER,
    "+B": PieceType.HORSE,
    "+R": PieceType.DRAGON,
    p: PieceType.PAWN,
    l: PieceType.LANCE,
    n: PieceType.KNIGHT,
    s: PieceType.SILVER,
    g: PieceType.GOLD,
    b: PieceType.BISHOP,
    r: PieceType.ROOK,
    k: PieceType.KING,
    "+p": PieceType.PROM_PAWN,
    "+l": PieceType.PROM_LANCE,
    "+n": PieceType.PROM_KNIGHT,
    "+s": PieceType.PROM_SILVER,
    "+b": PieceType.HORSE,
    "+r": PieceType.DRAGON
  };
  var sfenCharToColorMap = {
    P: Color.BLACK,
    L: Color.BLACK,
    N: Color.BLACK,
    S: Color.BLACK,
    G: Color.BLACK,
    B: Color.BLACK,
    R: Color.BLACK,
    K: Color.BLACK,
    "+P": Color.BLACK,
    "+L": Color.BLACK,
    "+N": Color.BLACK,
    "+S": Color.BLACK,
    "+B": Color.BLACK,
    "+R": Color.BLACK,
    p: Color.WHITE,
    l: Color.WHITE,
    n: Color.WHITE,
    s: Color.WHITE,
    g: Color.WHITE,
    b: Color.WHITE,
    r: Color.WHITE,
    k: Color.WHITE,
    "+p": Color.WHITE,
    "+l": Color.WHITE,
    "+n": Color.WHITE,
    "+s": Color.WHITE,
    "+b": Color.WHITE,
    "+r": Color.WHITE
  };
  var rotateMap = /* @__PURE__ */ new Map();
  rotateMap.set(PieceType.PAWN, {
    type: PieceType.PROM_PAWN,
    reverseColor: false
  });
  rotateMap.set(PieceType.LANCE, {
    type: PieceType.PROM_LANCE,
    reverseColor: false
  });
  rotateMap.set(PieceType.KNIGHT, {
    type: PieceType.PROM_KNIGHT,
    reverseColor: false
  });
  rotateMap.set(PieceType.SILVER, {
    type: PieceType.PROM_SILVER,
    reverseColor: false
  });
  rotateMap.set(PieceType.GOLD, { type: PieceType.GOLD, reverseColor: true });
  rotateMap.set(PieceType.BISHOP, { type: PieceType.HORSE, reverseColor: false });
  rotateMap.set(PieceType.ROOK, { type: PieceType.DRAGON, reverseColor: false });
  rotateMap.set(PieceType.KING, { type: PieceType.KING, reverseColor: true });
  rotateMap.set(PieceType.PROM_PAWN, {
    type: PieceType.PAWN,
    reverseColor: true
  });
  rotateMap.set(PieceType.PROM_LANCE, {
    type: PieceType.LANCE,
    reverseColor: true
  });
  rotateMap.set(PieceType.PROM_KNIGHT, {
    type: PieceType.KNIGHT,
    reverseColor: true
  });
  rotateMap.set(PieceType.PROM_SILVER, {
    type: PieceType.SILVER,
    reverseColor: true
  });
  rotateMap.set(PieceType.HORSE, { type: PieceType.BISHOP, reverseColor: true });
  rotateMap.set(PieceType.DRAGON, { type: PieceType.ROOK, reverseColor: true });
  var Piece = class _Piece {
    color;
    type;
    constructor(color, type) {
      this.color = color;
      this.type = type;
    }
    /**
     * 先手番の駒に変換します。
     */
    black() {
      return this.withColor(Color.BLACK);
    }
    /**
     * 後手番の駒に変換します。
     */
    white() {
      return this.withColor(Color.WHITE);
    }
    /**
     * 手番を変更した駒を返します。
     */
    withColor(color) {
      return new _Piece(color, this.type);
    }
    /**
     * 等しい駒かどうかを判定します。
     */
    equals(piece) {
      return this.type === piece.type && this.color === piece.color;
    }
    /**
     * 成った駒を返します。
     */
    promoted() {
      const type = promoteMap[this.type];
      return new _Piece(this.color, type || this.type);
    }
    /**
     * 成る前の駒を返します。
     */
    unpromoted() {
      const type = unpromoteMap[this.type];
      return new _Piece(this.color, type || this.type);
    }
    /**
     * 成ることが可能な駒かどうかを返します。
     */
    isPromotable() {
      return isPromotable(this.type);
    }
    /**
     * 駒の向きと種類をローテートします。
     * ex) 先手・歩 -> 先手・と -> 後手・歩 -> 後手・と -> 先手・歩
     */
    rotate() {
      const r = rotateMap.get(this.type);
      const piece = new _Piece(this.color, r ? r.type : this.type);
      if (r && r.reverseColor) {
        piece.color = reverseColor(this.color);
      }
      return piece;
    }
    /**
     * 手番と種類を一意に識別する ID を返します。
     */
    get id() {
      return this.color + "_" + this.type;
    }
    /**
     * SFEN形式の文字列を取得します。
     */
    get sfen() {
      switch (this.color) {
        default:
        case Color.BLACK:
          return toSFENCharBlack[this.type];
        case Color.WHITE:
          return toSFENCharWhite[this.type];
      }
    }
    /**
     * 指定した文字列が正しいSFEN形式の駒かどうかを判定します。
     * @param sfen
     */
    static isValidSFEN(sfen) {
      return !!sfenCharToTypeMap[sfen];
    }
    /**
     * SFEN形式の文字列から駒を生成します。
     * @param sfen
     */
    static newBySFEN(sfen) {
      const type = sfenCharToTypeMap[sfen];
      if (!type) {
        return null;
      }
      const color = sfenCharToColorMap[sfen];
      if (!color) {
        return null;
      }
      return new _Piece(color, type);
    }
  };

  // ../dl/ahoshogi/package/node_modules/tsshogi/dist/esm/direction.mjs
  var Direction;
  (function(Direction2) {
    Direction2["UP"] = "up";
    Direction2["DOWN"] = "down";
    Direction2["LEFT"] = "left";
    Direction2["RIGHT"] = "right";
    Direction2["LEFT_UP"] = "left_up";
    Direction2["RIGHT_UP"] = "right_up";
    Direction2["LEFT_DOWN"] = "left_down";
    Direction2["RIGHT_DOWN"] = "right_down";
    Direction2["LEFT_UP_KNIGHT"] = "left_up_knight";
    Direction2["RIGHT_UP_KNIGHT"] = "right_up_knight";
    Direction2["LEFT_DOWN_KNIGHT"] = "left_down_knight";
    Direction2["RIGHT_DOWN_KNIGHT"] = "right_down_knight";
  })(Direction || (Direction = {}));
  var reverseMap = {
    up: Direction.DOWN,
    down: Direction.UP,
    left: Direction.RIGHT,
    right: Direction.LEFT,
    left_up: Direction.RIGHT_DOWN,
    right_up: Direction.LEFT_DOWN,
    left_down: Direction.RIGHT_UP,
    right_down: Direction.LEFT_UP,
    left_up_knight: Direction.RIGHT_DOWN_KNIGHT,
    right_up_knight: Direction.LEFT_DOWN_KNIGHT,
    left_down_knight: Direction.RIGHT_UP_KNIGHT,
    right_down_knight: Direction.LEFT_UP_KNIGHT
  };
  function reverseDirection(dir) {
    return reverseMap[dir];
  }
  var directions = [
    Direction.UP,
    Direction.DOWN,
    Direction.LEFT,
    Direction.RIGHT,
    Direction.LEFT_UP,
    Direction.RIGHT_UP,
    Direction.LEFT_DOWN,
    Direction.RIGHT_DOWN,
    Direction.LEFT_UP_KNIGHT,
    Direction.RIGHT_UP_KNIGHT,
    Direction.LEFT_DOWN_KNIGHT,
    Direction.RIGHT_DOWN_KNIGHT
  ];
  var MoveType;
  (function(MoveType2) {
    MoveType2["SHORT"] = "short";
    MoveType2["LONG"] = "long";
  })(MoveType || (MoveType = {}));
  var movableDirectionMap = {
    black: {
      pawn: { up: MoveType.SHORT },
      lance: { up: MoveType.LONG },
      knight: { left_up_knight: MoveType.SHORT, right_up_knight: MoveType.SHORT },
      silver: {
        left_up: MoveType.SHORT,
        up: MoveType.SHORT,
        right_up: MoveType.SHORT,
        left_down: MoveType.SHORT,
        right_down: MoveType.SHORT
      },
      gold: {
        left_up: MoveType.SHORT,
        up: MoveType.SHORT,
        right_up: MoveType.SHORT,
        left: MoveType.SHORT,
        right: MoveType.SHORT,
        down: MoveType.SHORT
      },
      bishop: {
        left_up: MoveType.LONG,
        right_up: MoveType.LONG,
        left_down: MoveType.LONG,
        right_down: MoveType.LONG
      },
      rook: {
        up: MoveType.LONG,
        left: MoveType.LONG,
        right: MoveType.LONG,
        down: MoveType.LONG
      },
      king: {
        left_down: MoveType.SHORT,
        right_down: MoveType.SHORT,
        left_up: MoveType.SHORT,
        right_up: MoveType.SHORT,
        down: MoveType.SHORT,
        left: MoveType.SHORT,
        right: MoveType.SHORT,
        up: MoveType.SHORT
      },
      promPawn: {
        left_up: MoveType.SHORT,
        up: MoveType.SHORT,
        right_up: MoveType.SHORT,
        left: MoveType.SHORT,
        right: MoveType.SHORT,
        down: MoveType.SHORT
      },
      promLance: {
        left_up: MoveType.SHORT,
        up: MoveType.SHORT,
        right_up: MoveType.SHORT,
        left: MoveType.SHORT,
        right: MoveType.SHORT,
        down: MoveType.SHORT
      },
      promKnight: {
        left_up: MoveType.SHORT,
        up: MoveType.SHORT,
        right_up: MoveType.SHORT,
        left: MoveType.SHORT,
        right: MoveType.SHORT,
        down: MoveType.SHORT
      },
      promSilver: {
        left_up: MoveType.SHORT,
        up: MoveType.SHORT,
        right_up: MoveType.SHORT,
        left: MoveType.SHORT,
        right: MoveType.SHORT,
        down: MoveType.SHORT
      },
      horse: {
        left_up: MoveType.LONG,
        right_up: MoveType.LONG,
        left_down: MoveType.LONG,
        right_down: MoveType.LONG,
        up: MoveType.SHORT,
        left: MoveType.SHORT,
        right: MoveType.SHORT,
        down: MoveType.SHORT
      },
      dragon: {
        up: MoveType.LONG,
        left: MoveType.LONG,
        right: MoveType.LONG,
        down: MoveType.LONG,
        left_up: MoveType.SHORT,
        right_up: MoveType.SHORT,
        left_down: MoveType.SHORT,
        right_down: MoveType.SHORT
      }
    },
    white: {
      pawn: { down: MoveType.SHORT },
      lance: { down: MoveType.LONG },
      knight: {
        left_down_knight: MoveType.SHORT,
        right_down_knight: MoveType.SHORT
      },
      silver: {
        left_down: MoveType.SHORT,
        down: MoveType.SHORT,
        right_down: MoveType.SHORT,
        left_up: MoveType.SHORT,
        right_up: MoveType.SHORT
      },
      gold: {
        left_down: MoveType.SHORT,
        down: MoveType.SHORT,
        right_down: MoveType.SHORT,
        left: MoveType.SHORT,
        right: MoveType.SHORT,
        up: MoveType.SHORT
      },
      bishop: {
        left_down: MoveType.LONG,
        right_down: MoveType.LONG,
        left_up: MoveType.LONG,
        right_up: MoveType.LONG
      },
      rook: {
        down: MoveType.LONG,
        left: MoveType.LONG,
        right: MoveType.LONG,
        up: MoveType.LONG
      },
      king: {
        left_down: MoveType.SHORT,
        right_down: MoveType.SHORT,
        left_up: MoveType.SHORT,
        right_up: MoveType.SHORT,
        down: MoveType.SHORT,
        left: MoveType.SHORT,
        right: MoveType.SHORT,
        up: MoveType.SHORT
      },
      promPawn: {
        left_down: MoveType.SHORT,
        down: MoveType.SHORT,
        right_down: MoveType.SHORT,
        left: MoveType.SHORT,
        right: MoveType.SHORT,
        up: MoveType.SHORT
      },
      promLance: {
        left_down: MoveType.SHORT,
        down: MoveType.SHORT,
        right_down: MoveType.SHORT,
        left: MoveType.SHORT,
        right: MoveType.SHORT,
        up: MoveType.SHORT
      },
      promKnight: {
        left_down: MoveType.SHORT,
        down: MoveType.SHORT,
        right_down: MoveType.SHORT,
        left: MoveType.SHORT,
        right: MoveType.SHORT,
        up: MoveType.SHORT
      },
      promSilver: {
        left_down: MoveType.SHORT,
        down: MoveType.SHORT,
        right_down: MoveType.SHORT,
        left: MoveType.SHORT,
        right: MoveType.SHORT,
        up: MoveType.SHORT
      },
      horse: {
        left_down: MoveType.LONG,
        right_down: MoveType.LONG,
        left_up: MoveType.LONG,
        right_up: MoveType.LONG,
        down: MoveType.SHORT,
        left: MoveType.SHORT,
        right: MoveType.SHORT,
        up: MoveType.SHORT
      },
      dragon: {
        down: MoveType.LONG,
        left: MoveType.LONG,
        right: MoveType.LONG,
        up: MoveType.LONG,
        left_down: MoveType.SHORT,
        right_down: MoveType.SHORT,
        left_up: MoveType.SHORT,
        right_up: MoveType.SHORT
      }
    }
  };
  function movableDirections(piece) {
    return Object.keys(movableDirectionMap[piece.color][piece.type]);
  }
  function resolveMoveType(piece, direction) {
    return movableDirectionMap[piece.color][piece.type][direction];
  }
  var directionToDeltaMap = {
    up: { x: 0, y: -1 },
    down: { x: 0, y: 1 },
    left: { x: -1, y: 0 },
    right: { x: 1, y: 0 },
    left_up: { x: -1, y: -1 },
    right_up: { x: 1, y: -1 },
    left_down: { x: -1, y: 1 },
    right_down: { x: 1, y: 1 },
    left_up_knight: { x: -1, y: -2 },
    right_up_knight: { x: 1, y: -2 },
    left_down_knight: { x: -1, y: 2 },
    right_down_knight: { x: 1, y: 2 }
  };
  function vectorToDirectionAndDistance(x, y) {
    if (x === 1 && y === -2) {
      return { direction: Direction.RIGHT_UP_KNIGHT, distance: 1, ok: true };
    }
    if (x === -1 && y === -2) {
      return { direction: Direction.LEFT_UP_KNIGHT, distance: 1, ok: true };
    }
    if (x === 1 && y === 2) {
      return { direction: Direction.RIGHT_DOWN_KNIGHT, distance: 1, ok: true };
    }
    if (x === -1 && y === 2) {
      return { direction: Direction.LEFT_DOWN_KNIGHT, distance: 1, ok: true };
    }
    if (x !== 0 && y !== 0 && Math.abs(x) !== Math.abs(y)) {
      return { direction: "", distance: 0, ok: false };
    }
    let dx = x;
    let dy = y;
    let distance = 0;
    if (dx !== 0) {
      distance = Math.abs(dx);
      dx /= distance;
    }
    if (dy !== 0) {
      distance = Math.abs(dy);
      dy /= distance;
    }
    if (dx === -1 && dy === -1) {
      return { direction: Direction.LEFT_UP, distance, ok: true };
    }
    if (dx === 0 && dy === -1) {
      return { direction: Direction.UP, distance, ok: true };
    }
    if (dx === 1 && dy === -1) {
      return { direction: Direction.RIGHT_UP, distance, ok: true };
    }
    if (dx === -1 && dy === 0) {
      return { direction: Direction.LEFT, distance, ok: true };
    }
    if (dx === 1 && dy === 0) {
      return { direction: Direction.RIGHT, distance, ok: true };
    }
    if (dx === -1 && dy === 1) {
      return { direction: Direction.LEFT_DOWN, distance, ok: true };
    }
    if (dx === 0 && dy === 1) {
      return { direction: Direction.DOWN, distance, ok: true };
    }
    if (dx === 1 && dy === 1) {
      return { direction: Direction.RIGHT_DOWN, distance, ok: true };
    }
    return { direction: "", distance: 0, ok: false };
  }
  var VDirection;
  (function(VDirection2) {
    VDirection2["UP"] = "up";
    VDirection2["NONE"] = "none";
    VDirection2["DOWN"] = "down";
  })(VDirection || (VDirection = {}));
  function directionToVDirection(direction) {
    switch (direction) {
      case Direction.UP:
      case Direction.LEFT_UP:
      case Direction.RIGHT_UP:
      case Direction.LEFT_UP_KNIGHT:
      case Direction.RIGHT_UP_KNIGHT:
        return VDirection.UP;
      case Direction.DOWN:
      case Direction.LEFT_DOWN:
      case Direction.RIGHT_DOWN:
      case Direction.LEFT_DOWN_KNIGHT:
      case Direction.RIGHT_DOWN_KNIGHT:
        return VDirection.DOWN;
      default:
        return VDirection.NONE;
    }
  }
  var HDirection;
  (function(HDirection2) {
    HDirection2["LEFT"] = "left";
    HDirection2["NONE"] = "none";
    HDirection2["RIGHT"] = "right";
  })(HDirection || (HDirection = {}));
  function directionToHDirection(direction) {
    switch (direction) {
      case Direction.LEFT:
      case Direction.LEFT_UP:
      case Direction.LEFT_DOWN:
      case Direction.LEFT_UP_KNIGHT:
      case Direction.LEFT_DOWN_KNIGHT:
        return HDirection.LEFT;
      case Direction.RIGHT:
      case Direction.RIGHT_UP:
      case Direction.RIGHT_DOWN:
      case Direction.RIGHT_UP_KNIGHT:
      case Direction.RIGHT_DOWN_KNIGHT:
        return HDirection.RIGHT;
      default:
        return HDirection.NONE;
    }
  }

  // ../dl/ahoshogi/package/node_modules/tsshogi/dist/esm/square.mjs
  function usiFileToNumber(usi) {
    return usi >= "1" && usi <= "9" ? Number(usi) : null;
  }
  function usiRankToNumber(usi) {
    switch (usi) {
      case "a":
        return 1;
      case "b":
        return 2;
      case "c":
        return 3;
      case "d":
        return 4;
      case "e":
        return 5;
      case "f":
        return 6;
      case "g":
        return 7;
      case "h":
        return 8;
      case "i":
        return 9;
      default:
        return null;
    }
  }
  var sfenRanks = ["a", "b", "c", "d", "e", "f", "g", "h", "i"];
  var Square = class _Square {
    file;
    rank;
    constructor(file, rank) {
      this.file = file;
      this.rank = rank;
    }
    /**
     * 9筋を0としたx座標
     */
    get x() {
      return 9 - this.file;
    }
    /**
     * 1段目を0としたy座標
     */
    get y() {
      return this.rank - 1;
    }
    /**
     * 0～80のインデックス
     * 0=「9一」, 1=「8一」, ..., 80=「1九」
     */
    get index() {
      return this.y * 9 + this.x;
    }
    /**
     * 先後を反転したマスを取得します。
     */
    get opposite() {
      return new _Square(10 - this.file, 10 - this.rank);
    }
    neighbor(arg0, arg1) {
      switch (arg0) {
        case Direction.UP:
          return new _Square(this.file, this.rank - 1);
        case Direction.DOWN:
          return new _Square(this.file, this.rank + 1);
        case Direction.LEFT:
          return new _Square(this.file + 1, this.rank);
        case Direction.RIGHT:
          return new _Square(this.file - 1, this.rank);
        case Direction.LEFT_UP:
          return new _Square(this.file + 1, this.rank - 1);
        case Direction.RIGHT_UP:
          return new _Square(this.file - 1, this.rank - 1);
        case Direction.LEFT_DOWN:
          return new _Square(this.file + 1, this.rank + 1);
        case Direction.RIGHT_DOWN:
          return new _Square(this.file - 1, this.rank + 1);
        case Direction.LEFT_UP_KNIGHT:
          return new _Square(this.file + 1, this.rank - 2);
        case Direction.RIGHT_UP_KNIGHT:
          return new _Square(this.file - 1, this.rank - 2);
        case Direction.LEFT_DOWN_KNIGHT:
          return new _Square(this.file + 1, this.rank + 2);
        case Direction.RIGHT_DOWN_KNIGHT:
          return new _Square(this.file - 1, this.rank + 2);
      }
      const dx = arg0;
      const dy = arg1;
      return new _Square(this.file - dx, this.rank + dy);
    }
    /** 指定したマスへの方向を返します。 */
    directionTo(square) {
      return vectorToDirectionAndDistance(square.x - this.x, square.y - this.y).direction;
    }
    /** 有効なマス目であるか判定します。 */
    get valid() {
      return this.file >= 1 && this.file <= 9 && this.rank >= 1 && this.rank <= 9;
    }
    /** 同じマス目か判定します。 */
    equals(square) {
      return !!square && this.file === square.file && this.rank === square.rank;
    }
    /**
     * 座標を指定してマスを取得します。
     * @param x
     * @param y
     */
    static newByXY(x, y) {
      return new _Square(9 - x, y + 1);
    }
    /**
     * インデクスを指定してマスを取得します。
     * @param index
     */
    static newByIndex(index) {
      return new _Square(9 - index % 9, Math.trunc(index / 9) + 1);
    }
    /**
     * 全てのマス目の一覧
     */
    static all = [];
    /**
     * SFEN形式の文字列を取得します。
     * @deprecated Use usi instead.
     */
    get sfen() {
      return this.usi;
    }
    /**
     * USI形式の文字列を取得します。
     */
    get usi() {
      return this.file + sfenRanks[this.rank - 1];
    }
    /**
     * SFEN形式のマス目をパースします。
     * @param sfen
     * @deprecated Use newByUSI instead.
     */
    static parseSFENSquare(sfen) {
      return _Square.newByUSI(sfen);
    }
    /**
     * USI形式のマス目をパースします。
     * @param usi
     */
    static newByUSI(usi) {
      const file = usiFileToNumber(usi[0]);
      const rank = usiRankToNumber(usi[1]);
      if (!file || !rank) {
        return null;
      }
      return new _Square(file, rank);
    }
  };
  for (let index = 0; index < 81; index += 1) {
    Square.all.push(Square.newByIndex(index));
  }

  // ../dl/ahoshogi/package/node_modules/tsshogi/dist/esm/move.mjs
  var Move = class _Move {
    from;
    to;
    promote;
    color;
    pieceType;
    capturedPieceType;
    constructor(from, to, promote, color, pieceType, capturedPieceType) {
      this.from = from;
      this.to = to;
      this.promote = promote;
      this.color = color;
      this.pieceType = pieceType;
      this.capturedPieceType = capturedPieceType;
    }
    /**
     * 指し手が等しいかどうかを判定します。
     * @param move
     */
    equals(move) {
      if (!move) {
        return false;
      }
      return (this.from instanceof Square && move.from instanceof Square && this.from.equals(move.from) || !(this.from instanceof Square) && !(move.from instanceof Square) && this.from === move.from) && this.to.equals(move.to) && this.promote === move.promote && this.color === move.color && this.pieceType === move.pieceType && this.capturedPieceType === move.capturedPieceType;
    }
    /**
     * 成る手を返します。
     */
    withPromote() {
      return new _Move(this.from, this.to, true, this.color, this.pieceType, this.capturedPieceType);
    }
    /**
     * USI形式の文字列を取得します。
     */
    get usi() {
      let ret = "";
      if (this.from instanceof Square) {
        ret += this.from.usi;
      } else {
        ret += pieceTypeToSFEN(this.from) + "*";
      }
      ret += this.to.usi;
      if (this.promote) {
        ret += "+";
      }
      return ret;
    }
  };
  function parseUSIMove(usiMove) {
    let from;
    if (usiMove[1] === "*") {
      const piece = Piece.newBySFEN(usiMove[0]);
      if (!piece) {
        return null;
      }
      from = piece.type;
    } else {
      const square = Square.newByUSI(usiMove);
      if (!square) {
        return null;
      }
      from = square;
    }
    const to = Square.newByUSI(usiMove.substring(2));
    if (!to) {
      return null;
    }
    const promote = usiMove.length >= 5 && usiMove[4] === "+";
    return { from, to, promote };
  }
  var SpecialMoveType;
  (function(SpecialMoveType2) {
    SpecialMoveType2["START"] = "start";
    SpecialMoveType2["INTERRUPT"] = "interrupt";
    SpecialMoveType2["RESIGN"] = "resign";
    SpecialMoveType2["MAX_MOVES"] = "maxMoves";
    SpecialMoveType2["IMPASS"] = "impass";
    SpecialMoveType2["DRAW"] = "draw";
    SpecialMoveType2["REPETITION_DRAW"] = "repetitionDraw";
    SpecialMoveType2["MATE"] = "mate";
    SpecialMoveType2["NO_MATE"] = "noMate";
    SpecialMoveType2["TIMEOUT"] = "timeout";
    SpecialMoveType2["FOUL_WIN"] = "foulWin";
    SpecialMoveType2["FOUL_LOSE"] = "foulLose";
    SpecialMoveType2["ENTERING_OF_KING"] = "enteringOfKing";
    SpecialMoveType2["WIN_BY_DEFAULT"] = "winByDefault";
    SpecialMoveType2["LOSE_BY_DEFAULT"] = "loseByDefault";
    SpecialMoveType2["TRY"] = "try";
  })(SpecialMoveType || (SpecialMoveType = {}));
  function specialMove(type) {
    return { type };
  }
  function anySpecialMove(name) {
    return { type: "any", name };
  }
  function isKnownSpecialMove(move) {
    return !(move instanceof Move) && move.type !== "any";
  }
  function areSameSpecialMoves(a, b) {
    if (a.type === "any" && b.type === "any") {
      return a.name === b.name;
    }
    return a.type === b.type;
  }
  function areSameMoves(a, b) {
    if (a instanceof Move && b instanceof Move) {
      return a.equals(b);
    }
    if (a instanceof Move || b instanceof Move) {
      return false;
    }
    return areSameSpecialMoves(a, b);
  }

  // ../dl/ahoshogi/package/node_modules/tsshogi/dist/esm/board.mjs
  function sfenCharToNumber(sfen) {
    switch (sfen) {
      case "1":
        return 1;
      case "2":
        return 2;
      case "3":
        return 3;
      case "4":
        return 4;
      case "5":
        return 5;
      case "6":
        return 6;
      case "7":
        return 7;
      case "8":
        return 8;
      case "9":
        return 9;
      default:
        return null;
    }
  }
  var Board = class _Board {
    squares;
    constructor() {
      this.squares = new Array();
      for (let i = 0; i < 81; i += 1) {
        this.squares.push(null);
      }
      this.resetBySFEN("lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL");
    }
    /**
     * 指定したマスの駒を取得します。
     * @param square
     */
    at(square) {
      return this.squares[square.index];
    }
    /**
     * 指定したマスに駒を配置します。
     * @param square
     * @param piece
     */
    set(square, piece) {
      this.squares[square.index] = piece;
    }
    /**
     * 指定した2マスの駒を入れ替えます。
     * @param square1
     * @param square2
     */
    swap(square1, square2) {
      const tmp = this.squares[square1.index];
      this.squares[square1.index] = this.squares[square2.index];
      this.squares[square2.index] = tmp;
    }
    /**
     * 指定したマスの駒を取り除きます。
     * @param square
     */
    remove(square) {
      const removed = this.squares[square.index];
      this.squares[square.index] = null;
      return removed;
    }
    /**
     * 空ではないマスの一覧を取得します。
     */
    listNonEmptySquares() {
      return Square.all.filter((square) => {
        return this.squares[square.index];
      });
    }
    /**
     * 指定した手番の駒があるマスの一覧を取得します。
     * @param color
     */
    listSquaresByColor(color) {
      return Square.all.filter((square) => {
        const piece = this.squares[square.index];
        return piece && piece.color === color;
      });
    }
    /**
     * 指定した駒があるマスの一覧を取得します。
     * @param target
     */
    listSquaresByPiece(target) {
      return Square.all.filter((square) => {
        const piece = this.squares[square.index];
        return piece && target.equals(piece);
      });
    }
    /**
     * 全てのマスの駒を取り除きます。
     */
    clear() {
      Square.all.forEach((square) => {
        this.squares[square.index] = null;
      });
    }
    /**
     * SFEN形式の文字列を取得します。
     */
    get sfen() {
      let ret = "";
      let empty = 0;
      for (let y = 0; y < 9; y += 1) {
        for (let x = 0; x < 9; x += 1) {
          const piece = this.at(Square.newByXY(x, y));
          if (piece) {
            if (empty) {
              ret += empty;
              empty = 0;
            }
            ret += piece.sfen;
          } else {
            empty += 1;
          }
        }
        if (empty) {
          ret += empty;
          empty = 0;
        }
        if (y !== 8) {
          ret += "/";
        }
      }
      return ret;
    }
    /**
     * SFENで盤面を初期化します。
     * @param sfen
     */
    resetBySFEN(sfen) {
      if (!_Board.isValidSFEN(sfen)) {
        return false;
      }
      this.clear();
      const rows = sfen.split("/");
      for (let y = 0; y < 9; y += 1) {
        let x = 0;
        for (let i = 0; i < rows[y].length; i += 1) {
          let c = rows[y][i];
          if (c === "+") {
            i += 1;
            c += rows[y][i];
          }
          const n = sfenCharToNumber(c);
          if (n) {
            x += n;
          } else {
            this.set(Square.newByXY(x, y), Piece.newBySFEN(c));
            x += 1;
          }
        }
      }
      return true;
    }
    /**
     * 指定した手番の玉のマスを返します。
     * @param color
     */
    findKing(color) {
      const king = new Piece(color, PieceType.KING);
      return Square.all.find((square) => {
        const piece = this.at(square);
        if (piece && king.equals(piece)) {
          return true;
        }
        return;
      });
    }
    /**
     * 指定したマスに指定した手番の駒の利きがあるかどうかを判定します。
     * @param target
     * @param color
     * @param option
     */
    hasPower(target, color, option) {
      return !!directions.find((dir) => {
        let step = 0;
        for (let square = target.neighbor(dir); square.valid; square = square.neighbor(dir)) {
          step += 1;
          if (option && option.filled && square.equals(option.filled)) {
            break;
          }
          if (option && option.ignore && square.equals(option.ignore)) {
            continue;
          }
          const piece = this.at(square);
          if (piece) {
            if (piece.color !== color) {
              return false;
            }
            const rdir = reverseDirection(dir);
            const type = resolveMoveType(piece, rdir);
            return type === MoveType.LONG || type === MoveType.SHORT && step === 1;
          }
        }
        return false;
      });
    }
    /**
     * 指定した手番の玉に対して王手がかかっているかどうかを判定します。
     * @param kingColor
     * @param option
     */
    isChecked(kingColor, option) {
      const square = this.findKing(kingColor);
      if (!square) {
        return false;
      }
      return this.hasPower(square, reverseColor(kingColor), {
        filled: option && option.filled,
        ignore: option && option.ignore
      });
    }
    /**
     * 文字列が正しいSFEN形式であるか判定します。
     * @param sfen
     */
    static isValidSFEN(sfen) {
      const rows = sfen.split("/");
      if (rows.length !== 9) {
        return false;
      }
      for (let y = 0; y < 9; y += 1) {
        let x = 0;
        for (let i = 0; i < rows[y].length; i += 1) {
          let c = rows[y][i];
          if (c === "+") {
            i += 1;
            c += rows[y][i];
          }
          const n = sfenCharToNumber(c);
          if (n) {
            x += n;
          } else if (Piece.isValidSFEN(c)) {
            x += 1;
          } else {
            return false;
          }
        }
        if (x !== 9) {
          return false;
        }
      }
      return true;
    }
    /**
     * 別のオブジェクトから盤面をコピーします。
     * @param board
     */
    copyFrom(board) {
      Square.all.forEach((square) => {
        this.squares[square.index] = board.at(square);
      });
    }
  };

  // ../dl/ahoshogi/package/node_modules/tsshogi/dist/esm/hand.mjs
  function buildSFEN(n, piece) {
    if (n === 0) {
      return "";
    }
    return (n !== 1 ? n : "") + piece.sfen;
  }
  var Hand = class _Hand {
    pieces;
    constructor() {
      this.pieces = /* @__PURE__ */ new Map();
      this.pieces.set(PieceType.PAWN, 0);
      this.pieces.set(PieceType.LANCE, 0);
      this.pieces.set(PieceType.KNIGHT, 0);
      this.pieces.set(PieceType.SILVER, 0);
      this.pieces.set(PieceType.GOLD, 0);
      this.pieces.set(PieceType.BISHOP, 0);
      this.pieces.set(PieceType.ROOK, 0);
    }
    /**
     * 持ち駒の種類と枚数の一覧を取得します。
     */
    get counts() {
      return [
        { type: PieceType.ROOK, count: this.count(PieceType.ROOK) },
        { type: PieceType.BISHOP, count: this.count(PieceType.BISHOP) },
        { type: PieceType.GOLD, count: this.count(PieceType.GOLD) },
        { type: PieceType.SILVER, count: this.count(PieceType.SILVER) },
        { type: PieceType.KNIGHT, count: this.count(PieceType.KNIGHT) },
        { type: PieceType.LANCE, count: this.count(PieceType.LANCE) },
        { type: PieceType.PAWN, count: this.count(PieceType.PAWN) }
      ];
    }
    /**
     * 持ち駒の枚数を取得します。
     * @param pieceType
     */
    count(pieceType) {
      return Math.max(this.pieces.get(pieceType), 0);
    }
    /**
     * 持ち駒の枚数を設定します。
     * @param pieceType
     * @param count
     */
    set(pieceType, count) {
      this.pieces.set(pieceType, count);
    }
    /**
     * 持ち駒を追加します。
     * @param pieceType
     * @param n
     */
    add(pieceType, n) {
      let c = this.pieces.get(pieceType);
      c += n;
      this.pieces.set(pieceType, c);
      return c;
    }
    /**
     * 持ち駒を減らします。
     * @param pieceType
     * @param n
     */
    reduce(pieceType, n) {
      let c = this.pieces.get(pieceType);
      c -= n;
      this.pieces.set(pieceType, c);
      return c;
    }
    /**
     * 駒の種類ごとにハンドラーを呼び出します。
     * @param handler
     */
    forEach(handler) {
      handler(PieceType.PAWN, this.pieces.get(PieceType.PAWN));
      handler(PieceType.LANCE, this.pieces.get(PieceType.LANCE));
      handler(PieceType.KNIGHT, this.pieces.get(PieceType.KNIGHT));
      handler(PieceType.SILVER, this.pieces.get(PieceType.SILVER));
      handler(PieceType.GOLD, this.pieces.get(PieceType.GOLD));
      handler(PieceType.BISHOP, this.pieces.get(PieceType.BISHOP));
      handler(PieceType.ROOK, this.pieces.get(PieceType.ROOK));
    }
    /**
     * 先手の持ち駒に対してSFEN形式の文字列を取得します。
     */
    get sfenBlack() {
      return this.formatSFEN(Color.BLACK);
    }
    /**
     * 後手の持ち駒に対してSFEN形式の文字列を取得します。
     */
    get sfenWhite() {
      return this.formatSFEN(Color.WHITE);
    }
    /**
     * SFEN形式の文字列を取得します。
     * @param color
     */
    formatSFEN(color) {
      let ret = "";
      ret += buildSFEN(this.count(PieceType.ROOK), new Piece(color, PieceType.ROOK));
      ret += buildSFEN(this.count(PieceType.BISHOP), new Piece(color, PieceType.BISHOP));
      ret += buildSFEN(this.count(PieceType.GOLD), new Piece(color, PieceType.GOLD));
      ret += buildSFEN(this.count(PieceType.SILVER), new Piece(color, PieceType.SILVER));
      ret += buildSFEN(this.count(PieceType.KNIGHT), new Piece(color, PieceType.KNIGHT));
      ret += buildSFEN(this.count(PieceType.LANCE), new Piece(color, PieceType.LANCE));
      ret += buildSFEN(this.count(PieceType.PAWN), new Piece(color, PieceType.PAWN));
      if (ret === "") {
        return "-";
      }
      return ret;
    }
    /**
     * SFEN形式の文字列を取得します。
     * @param black
     * @param white
     */
    static formatSFEN(black, white) {
      const b = black.sfenBlack;
      const w = white.sfenWhite;
      if (b === "-" && w === "-") {
        return "-";
      }
      if (w === "-") {
        return b;
      }
      if (b === "-") {
        return w;
      }
      return b + w;
    }
    /**
     * 指定した文字列が正しい持ち駒のSFENであるかどうかを判定します。
     * @param sfen
     */
    static isValidSFEN(sfen) {
      if (sfen === "-") {
        return true;
      }
      return /^(?:[0-9]{0,2}[PLNSGBRplnsgbr])+$/.test(sfen);
    }
    /**
     * 持ち駒のSFENを解析します。
     * @param sfen
     */
    static parseSFEN(sfen) {
      if (sfen === "-") {
        return { black: new _Hand(), white: new _Hand() };
      }
      const sections = sfen.match(/([0-9]{0,2}[PLNSGBRplnsgbr])/g);
      if (!sections) {
        return null;
      }
      const black = new _Hand();
      const white = new _Hand();
      for (let i = 0; i < sections.length; i += 1) {
        const section = sections[i];
        let n = 1;
        if (section.length >= 2) {
          n = Number(section.substring(0, section.length - 1));
        }
        const piece = Piece.newBySFEN(section[section.length - 1]);
        if (piece.color === Color.BLACK) {
          black.add(piece.type, n);
        } else {
          white.add(piece.type, n);
        }
      }
      return { black, white };
    }
    /**
     * 別のオブジェクトからコピーします。
     * @param hand
     */
    copyFrom(hand) {
      hand.pieces.forEach((n, pieceType) => {
        this.pieces.set(pieceType, n);
      });
    }
  };

  // ../dl/ahoshogi/package/node_modules/tsshogi/dist/esm/position.mjs
  var InitialPositionType;
  (function(InitialPositionType2) {
    InitialPositionType2["STANDARD"] = "standard";
    InitialPositionType2["EMPTY"] = "empty";
    InitialPositionType2["HANDICAP_LANCE"] = "handicapLance";
    InitialPositionType2["HANDICAP_RIGHT_LANCE"] = "handicapRightLance";
    InitialPositionType2["HANDICAP_BISHOP"] = "handicapBishop";
    InitialPositionType2["HANDICAP_ROOK"] = "handicapRook";
    InitialPositionType2["HANDICAP_ROOK_LANCE"] = "handicapRookLance";
    InitialPositionType2["HANDICAP_2PIECES"] = "handicap2Pieces";
    InitialPositionType2["HANDICAP_4PIECES"] = "handicap4Pieces";
    InitialPositionType2["HANDICAP_6PIECES"] = "handicap6Pieces";
    InitialPositionType2["HANDICAP_8PIECES"] = "handicap8Pieces";
    InitialPositionType2["HANDICAP_10PIECES"] = "handicap10Pieces";
    InitialPositionType2["TSUME_SHOGI"] = "tsumeShogi";
    InitialPositionType2["TSUME_SHOGI_2KINGS"] = "tsumeShogi2Kings";
  })(InitialPositionType || (InitialPositionType = {}));
  var InitialPositionSFEN;
  (function(InitialPositionSFEN2) {
    InitialPositionSFEN2["STANDARD"] = "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1";
    InitialPositionSFEN2["EMPTY"] = "9/9/9/9/9/9/9/9/9 b - 1";
    InitialPositionSFEN2["HANDICAP_LANCE"] = "lnsgkgsn1/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1";
    InitialPositionSFEN2["HANDICAP_RIGHT_LANCE"] = "1nsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1";
    InitialPositionSFEN2["HANDICAP_BISHOP"] = "lnsgkgsnl/1r7/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1";
    InitialPositionSFEN2["HANDICAP_ROOK"] = "lnsgkgsnl/7b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1";
    InitialPositionSFEN2["HANDICAP_ROOK_LANCE"] = "lnsgkgsn1/7b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1";
    InitialPositionSFEN2["HANDICAP_2PIECES"] = "lnsgkgsnl/9/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1";
    InitialPositionSFEN2["HANDICAP_4PIECES"] = "1nsgkgsn1/9/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1";
    InitialPositionSFEN2["HANDICAP_6PIECES"] = "2sgkgs2/9/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1";
    InitialPositionSFEN2["HANDICAP_8PIECES"] = "3gkg3/9/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1";
    InitialPositionSFEN2["HANDICAP_10PIECES"] = "4k4/9/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1";
    InitialPositionSFEN2["TSUME_SHOGI"] = "4k4/9/9/9/9/9/9/9/9 b 2r2b4g4s4n4l18p 1";
    InitialPositionSFEN2["TSUME_SHOGI_2KINGS"] = "4k4/9/9/9/9/9/9/9/4K4 b 2r2b4g4s4n4l18p 1";
  })(InitialPositionSFEN || (InitialPositionSFEN = {}));
  function initialPositionTypeToSFEN(type) {
    return {
      [InitialPositionType.STANDARD]: InitialPositionSFEN.STANDARD,
      [InitialPositionType.EMPTY]: InitialPositionSFEN.EMPTY,
      [InitialPositionType.HANDICAP_LANCE]: InitialPositionSFEN.HANDICAP_LANCE,
      [InitialPositionType.HANDICAP_RIGHT_LANCE]: InitialPositionSFEN.HANDICAP_RIGHT_LANCE,
      [InitialPositionType.HANDICAP_BISHOP]: InitialPositionSFEN.HANDICAP_BISHOP,
      [InitialPositionType.HANDICAP_ROOK]: InitialPositionSFEN.HANDICAP_ROOK,
      [InitialPositionType.HANDICAP_ROOK_LANCE]: InitialPositionSFEN.HANDICAP_ROOK_LANCE,
      [InitialPositionType.HANDICAP_2PIECES]: InitialPositionSFEN.HANDICAP_2PIECES,
      [InitialPositionType.HANDICAP_4PIECES]: InitialPositionSFEN.HANDICAP_4PIECES,
      [InitialPositionType.HANDICAP_6PIECES]: InitialPositionSFEN.HANDICAP_6PIECES,
      [InitialPositionType.HANDICAP_8PIECES]: InitialPositionSFEN.HANDICAP_8PIECES,
      [InitialPositionType.HANDICAP_10PIECES]: InitialPositionSFEN.HANDICAP_10PIECES,
      [InitialPositionType.TSUME_SHOGI]: InitialPositionSFEN.TSUME_SHOGI,
      [InitialPositionType.TSUME_SHOGI_2KINGS]: InitialPositionSFEN.TSUME_SHOGI_2KINGS
    }[type];
  }
  var invalidRankMap = {
    black: {
      pawn: { 1: true },
      lance: { 1: true },
      knight: { 1: true, 2: true }
    },
    white: {
      pawn: { 9: true },
      lance: { 9: true },
      knight: { 9: true, 8: true }
    }
  };
  function isInvalidRank(color, type, rank) {
    const rule = invalidRankMap[color][type];
    return rule ? rule[rank] : false;
  }
  function isPromotableRank(color, rank) {
    if (color === Color.BLACK) {
      return rank <= 3;
    }
    return rank >= 7;
  }
  function pawnExists(color, board, file) {
    for (let rank = 1; rank <= 9; rank += 1) {
      const piece = board.at(new Square(file, rank));
      if (piece && piece.type === PieceType.PAWN && piece.color === color) {
        return true;
      }
    }
    return false;
  }
  var Position = class _Position {
    _board = new Board();
    _color = Color.BLACK;
    _blackHand = new Hand();
    _whiteHand = new Hand();
    /**
     * 盤面
     */
    get board() {
      return this._board;
    }
    /**
     * 手番
     */
    get color() {
      return this._color;
    }
    /**
     * 先手の持ち駒
     */
    get blackHand() {
      return this._blackHand;
    }
    /**
     * 後手の持ち駒
     */
    get whiteHand() {
      return this._whiteHand;
    }
    /**
     * 指定した手番の持ち駒を取得します。
     * @param color
     */
    hand(color) {
      if (color === Color.BLACK) {
        return this._blackHand;
      }
      return this._whiteHand;
    }
    /**
     * 王手がかかっているかどうかを判定します。
     */
    get checked() {
      return this._board.isChecked(this.color);
    }
    /**
     * 現在の局面における指し手を生成します。
     * @param from
     * @param to
     */
    createMove(from, to) {
      let pieceType;
      if (from instanceof Square) {
        const piece = this._board.at(from);
        if (!piece) {
          return null;
        }
        pieceType = piece.type;
      } else {
        pieceType = from;
      }
      const capturedPiece = this._board.at(to);
      return new Move(from, to, false, this.color, pieceType, capturedPiece ? capturedPiece.type : null);
    }
    /**
     * USI形式の指し手から Move オブジェクトを生成します。
     * @param usiMove
     */
    createMoveByUSI(usiMove) {
      const m = parseUSIMove(usiMove);
      if (!m) {
        return null;
      }
      let move = this.createMove(m.from, m.to);
      if (!move) {
        return null;
      }
      if (m.promote) {
        move = move.withPromote();
      }
      return move;
    }
    /**
     * 打ち歩詰めかどうかを判定します。
     * @param move
     */
    isPawnDropMate(move) {
      if (move.from instanceof Square) {
        return false;
      }
      if (move.pieceType !== PieceType.PAWN) {
        return false;
      }
      const kingSquare = move.to.neighbor(move.color === Color.BLACK ? Direction.UP : Direction.DOWN);
      const king = this.board.at(kingSquare);
      if (!king || king.type !== PieceType.KING || king.color === move.color) {
        return false;
      }
      const movable = movableDirections(king).find((dir) => {
        const to = kingSquare.neighbor(dir);
        if (!to.valid) {
          return false;
        }
        const piece = this.board.at(to);
        if (piece && piece.color == king.color) {
          return false;
        }
        return !this.board.hasPower(to, move.color, { filled: move.to });
      });
      if (movable) {
        return false;
      }
      return !this.board.listSquaresByColor(king.color).find((from) => {
        return !from.equals(kingSquare) && this.isMovable(from, move.to) && !this.board.isChecked(king.color, {
          filled: move.to,
          ignore: from
        });
      });
    }
    /**
     * 指定したマスに利いている駒のマス目を列挙します。
     * @param to
     * @param piece
     */
    listAttackers(to) {
      return this.board.listNonEmptySquares().filter((from) => {
        return this.isMovable(from, to);
      });
    }
    /**
     * 指定したマスに利いている指定した駒のマス目を列挙します。
     * @param to
     * @param piece
     */
    listAttackersByPiece(to, piece) {
      return this.board.listSquaresByPiece(piece).filter((from) => {
        return this.isMovable(from, to);
      });
    }
    /**
     * 合法手かどうかを判定します。
     * @param move
     */
    isValidMove(move) {
      if (move.from instanceof Square) {
        const target = this._board.at(move.from);
        if (!target || target.color !== this.color || target.type !== move.pieceType) {
          return false;
        }
        if (!this.isMovable(move.from, move.to)) {
          return false;
        }
        const captured = this._board.at(move.to);
        if (captured && captured.color === this.color) {
          return false;
        }
        if (captured === null !== (move.capturedPieceType === null)) {
          return false;
        }
        if (captured && move.capturedPieceType && captured.type !== move.capturedPieceType) {
          return false;
        }
        if (move.promote) {
          if (!target.isPromotable()) {
            return false;
          }
          if (!isPromotableRank(this.color, move.from.rank) && !isPromotableRank(this.color, move.to.rank)) {
            return false;
          }
        } else if (isInvalidRank(this.color, target.type, move.to.rank)) {
          return false;
        }
        if (move.pieceType !== PieceType.KING ? this._board.isChecked(this.color, {
          filled: move.to,
          ignore: move.from
        }) : this._board.hasPower(move.to, reverseColor(this.color), {
          ignore: move.from
        })) {
          return false;
        }
      } else {
        if (move.promote) {
          return false;
        }
        if (move.color !== this.color) {
          return false;
        }
        if (this.hand(this.color).count(move.from) === 0) {
          return false;
        }
        if (this._board.at(move.to)) {
          return false;
        }
        if (isInvalidRank(this.color, move.from, move.to.rank)) {
          return false;
        }
        if (move.from === PieceType.PAWN && pawnExists(this.color, this._board, move.to.file)) {
          return false;
        }
        if (this._board.isChecked(this.color, { filled: move.to })) {
          return false;
        }
        if (this.isPawnDropMate(move)) {
          return false;
        }
      }
      return true;
    }
    /**
     * 指定した指し手で駒を動かします。
     * @param move
     * @param opt
     */
    doMove(move, opt) {
      if (!(opt && opt.ignoreValidation) && !this.isValidMove(move)) {
        return false;
      }
      if (move.from instanceof Square) {
        const target = this._board.at(move.from);
        if (!target) {
          return false;
        }
        const captured = this._board.at(move.to);
        this._board.remove(move.from);
        this._board.set(move.to, move.promote ? target.promoted() : target);
        if (captured && captured.type !== PieceType.KING) {
          this.hand(this.color).add(captured.unpromoted().type, 1);
        }
      } else {
        this.hand(this.color).reduce(move.from, 1);
        this._board.set(move.to, new Piece(this.color, move.from));
      }
      this._color = reverseColor(this.color);
      return true;
    }
    /**
     * 指定した指し手を元に戻します。
     * @param move
     * @param opt
     */
    undoMove(move) {
      this._color = reverseColor(this.color);
      if (move.from instanceof Square) {
        this._board.set(move.from, new Piece(this.color, move.pieceType));
        if (move.capturedPieceType) {
          const capturedPiece = new Piece(reverseColor(this.color), move.capturedPieceType);
          this._board.set(move.to, capturedPiece);
          if (capturedPiece.type !== PieceType.KING) {
            this.hand(this.color).reduce(capturedPiece.unpromoted().type, 1);
          }
        } else {
          this._board.remove(move.to);
        }
      } else {
        this.hand(this.color).add(move.from, 1);
        this._board.remove(move.to);
      }
    }
    /**
     * 有効な編集作業かどうかを判定します。
     * @param from
     * @param to
     */
    isValidEditing(from, to) {
      if (from instanceof Square) {
        const piece = this._board.at(from);
        if (!piece) {
          return false;
        }
        if (to instanceof Square) {
          if (from.equals(to)) {
            return false;
          }
        } else if (piece.type === PieceType.KING) {
          return false;
        }
      } else {
        if (!from.color) {
          return false;
        }
        if (this.hand(from.color).count(from.type) === 0) {
          return false;
        }
        if (to instanceof Square) {
          if (this._board.at(to)) {
            return false;
          }
        } else if (from.color === to) {
          return false;
        }
      }
      return true;
    }
    /**
     * 盤面を編集します。
     * @param change
     */
    edit(change) {
      if (change.move) {
        if (!this.isValidEditing(change.move.from, change.move.to)) {
          return false;
        }
        if (!(change.move.from instanceof Square)) {
          this.hand(change.move.from.color).reduce(change.move.from.type, 1);
          if (change.move.to instanceof Square) {
            this._board.set(change.move.to, change.move.from);
          } else {
            this.hand(change.move.to).add(change.move.from.type, 1);
          }
        } else if (!(change.move.to instanceof Square)) {
          const piece = this._board.remove(change.move.from);
          this.hand(change.move.to).add(piece.unpromoted().type, 1);
        } else {
          this._board.swap(change.move.from, change.move.to);
        }
      }
      if (change.rotate) {
        const piece = this._board.at(change.rotate);
        if (piece) {
          this._board.set(change.rotate, piece.rotate());
        }
      }
      return true;
    }
    // Deprecated: Use resetBySFEN() instead.
    reset(type) {
      this.resetBySFEN(initialPositionTypeToSFEN(type));
    }
    /**
     * SFEN形式の文字列を返します。
     */
    get sfen() {
      return this.getSFEN(1);
    }
    /**
     * 手数を指定してSFEN形式の文字列を取得します。
     * @param nextPly
     */
    getSFEN(nextPly) {
      let ret = `${this._board.sfen} ${colorToSFEN(this.color)} `;
      ret += Hand.formatSFEN(this._blackHand, this._whiteHand);
      ret += " " + Math.max(nextPly, 1);
      return ret;
    }
    /**
     * SFENで盤面を初期化します。
     * @param sfen
     */
    resetBySFEN(sfen) {
      if (!_Position.isValidSFEN(sfen)) {
        return false;
      }
      const sections = sfen.split(" ");
      if (sections[0] === "sfen") {
        sections.shift();
      }
      this._board.resetBySFEN(sections[0]);
      this._color = parseSFENColor(sections[1]);
      const hands = Hand.parseSFEN(sections[2]);
      this._blackHand = hands.black;
      this._whiteHand = hands.white;
      return true;
    }
    /**
     * 手番を設定します。
     * @param color
     */
    setColor(color) {
      this._color = color;
    }
    /**
     * 正しいSFEN形式の文字列かどうかを判定します。
     * @param sfen
     */
    static isValidSFEN(sfen) {
      const sections = sfen.split(" ");
      if ((sections.length === 5 || sections.length === 4) && sections[0] === "sfen") {
        sections.shift();
      }
      if (sections.length !== 4 && sections.length !== 3) {
        return false;
      }
      if (!Board.isValidSFEN(sections[0])) {
        return false;
      }
      if (!isValidSFENColor(sections[1])) {
        return false;
      }
      if (!Hand.isValidSFEN(sections[2])) {
        return false;
      }
      if (sections.length === 4 && !/[0-9]+/.test(sections[3])) {
        return false;
      }
      return true;
    }
    /**
     * SFEN形式の文字列から局面を生成します。
     */
    static newBySFEN(sfen) {
      const position = new _Position();
      return position.resetBySFEN(sfen) ? position : null;
    }
    isMovable(from, to) {
      const dx = to.x - from.x;
      const dy = to.y - from.y;
      const { direction, distance, ok } = vectorToDirectionAndDistance(dx, dy);
      if (!ok) {
        return false;
      }
      const piece = this._board.at(from);
      if (!piece) {
        return false;
      }
      switch (resolveMoveType(piece, direction)) {
        default:
          return false;
        case MoveType.SHORT:
          return distance === 1;
        case MoveType.LONG: {
          const d = directionToDeltaMap[direction];
          for (let square = from.neighbor(d.x, d.y); square.valid; square = square.neighbor(d.x, d.y)) {
            if (square.equals(to)) {
              return true;
            }
            if (this._board.at(square)) {
              return false;
            }
          }
          return false;
        }
      }
    }
    /**
     * 別のオブジェクトからコピーします。
     * @param position
     */
    copyFrom(position) {
      this._board.copyFrom(position._board);
      this._color = position.color;
      this._blackHand.copyFrom(position._blackHand);
      this._whiteHand.copyFrom(position._whiteHand);
    }
    /**
     * クローンを生成します。
     */
    clone() {
      const position = new _Position();
      position.copyFrom(this);
      return position;
    }
  };
  function countExistingPieces(position) {
    const result = {
      pawn: 0,
      lance: 0,
      knight: 0,
      silver: 0,
      gold: 0,
      bishop: 0,
      rook: 0,
      king: 0,
      promPawn: 0,
      promLance: 0,
      promKnight: 0,
      promSilver: 0,
      horse: 0,
      dragon: 0
    };
    Square.all.forEach((square) => {
      const piece = position.board.at(square);
      if (piece) {
        result[piece.type] += 1;
      }
    });
    position.blackHand.forEach((pieceType, n) => {
      result[pieceType] += n;
    });
    position.whiteHand.forEach((pieceType, n) => {
      result[pieceType] += n;
    });
    return result;
  }
  function countNotExistingPieces(position) {
    const existed = countExistingPieces(position);
    return {
      pawn: 18 - existed.pawn - existed.promPawn,
      lance: 4 - existed.lance - existed.promLance,
      knight: 4 - existed.knight - existed.promKnight,
      silver: 4 - existed.silver - existed.promSilver,
      gold: 4 - existed.gold,
      bishop: 2 - existed.bishop - existed.horse,
      rook: 2 - existed.rook - existed.dragon,
      king: 2 - existed.king,
      promPawn: 0,
      promLance: 0,
      promKnight: 0,
      promSilver: 0,
      horse: 0,
      dragon: 0
    };
  }
  var JishogiDeclarationRule;
  (function(JishogiDeclarationRule2) {
    JishogiDeclarationRule2["GENERAL24"] = "general24";
    JishogiDeclarationRule2["GENERAL27"] = "general27";
  })(JishogiDeclarationRule || (JishogiDeclarationRule = {}));
  var JishogiDeclarationResult;
  (function(JishogiDeclarationResult2) {
    JishogiDeclarationResult2["WIN"] = "win";
    JishogiDeclarationResult2["LOSE"] = "lose";
    JishogiDeclarationResult2["DRAW"] = "draw";
  })(JishogiDeclarationResult || (JishogiDeclarationResult = {}));
  function invadingPieces(board, color) {
    return board.listNonEmptySquares().filter((square) => {
      if (!isPromotableRank(color, square.rank)) {
        return false;
      }
      const piece = board.at(square);
      return piece?.color === color && piece?.type !== PieceType.KING;
    }).map((square) => board.at(square));
  }
  function countJishogiPoint(position, color) {
    let point = 0;
    Square.all.forEach((square) => {
      const piece = position.board.at(square);
      if (piece?.color === color && piece.type !== PieceType.KING) {
        const type = piece.unpromoted().type;
        point += type === PieceType.BISHOP || type === PieceType.ROOK ? 5 : 1;
      }
    });
    const hand = position.hand(color);
    point += hand.count(PieceType.PAWN) + hand.count(PieceType.LANCE) + hand.count(PieceType.KNIGHT) + hand.count(PieceType.SILVER) + hand.count(PieceType.GOLD) + hand.count(PieceType.BISHOP) * 5 + hand.count(PieceType.ROOK) * 5;
    if (color === Color.WHITE) {
      const notExisting = countNotExistingPieces(position);
      point += notExisting.pawn + notExisting.lance + notExisting.knight + notExisting.silver + notExisting.gold + notExisting.bishop * 5 + notExisting.rook * 5;
    }
    return point;
  }
  function countJishogiDeclarationPoint(position, color) {
    let point = 0;
    for (const piece of invadingPieces(position.board, color)) {
      const type = piece.unpromoted().type;
      point += type === PieceType.BISHOP || type === PieceType.ROOK ? 5 : 1;
    }
    const hand = position.hand(color);
    point += hand.count(PieceType.PAWN) + hand.count(PieceType.LANCE) + hand.count(PieceType.KNIGHT) + hand.count(PieceType.SILVER) + hand.count(PieceType.GOLD) + hand.count(PieceType.BISHOP) * 5 + hand.count(PieceType.ROOK) * 5;
    if (color === Color.WHITE) {
      const notExisting = countNotExistingPieces(position);
      point += notExisting.pawn + notExisting.lance + notExisting.knight + notExisting.silver + notExisting.gold + notExisting.bishop * 5 + notExisting.rook * 5;
    }
    return point;
  }
  function judgeJishogiDeclaration(rule, position, color) {
    if (position.color !== color) {
      return JishogiDeclarationResult.LOSE;
    }
    const king = position.board.findKing(color);
    if (!king || !isPromotableRank(color, king.rank)) {
      return JishogiDeclarationResult.LOSE;
    }
    if (position.board.isChecked(color)) {
      return JishogiDeclarationResult.LOSE;
    }
    if (invadingPieces(position.board, color).length < 10) {
      return JishogiDeclarationResult.LOSE;
    }
    const point = countJishogiDeclarationPoint(position, color);
    if (rule === JishogiDeclarationRule.GENERAL24) {
      return point >= 31 ? JishogiDeclarationResult.WIN : point >= 24 ? JishogiDeclarationResult.DRAW : JishogiDeclarationResult.LOSE;
    }
    if (color === Color.BLACK) {
      return point >= 28 ? JishogiDeclarationResult.WIN : JishogiDeclarationResult.LOSE;
    } else {
      return point >= 27 ? JishogiDeclarationResult.WIN : JishogiDeclarationResult.LOSE;
    }
  }

  // ../dl/ahoshogi/package/node_modules/tsshogi/dist/esm/text.mjs
  var stringToNumberMap = {
    "1": 1,
    "2": 2,
    "3": 3,
    "4": 4,
    "5": 5,
    "6": 6,
    "7": 7,
    "8": 8,
    "9": 9,
    "１": 1,
    "２": 2,
    "３": 3,
    "４": 4,
    "５": 5,
    "６": 6,
    "７": 7,
    "８": 8,
    "９": 9,
    一: 1,
    二: 2,
    三: 3,
    四: 4,
    五: 5,
    六: 6,
    七: 7,
    八: 8,
    九: 9,
    十: 10,
    十一: 11,
    十二: 12,
    十三: 13,
    十四: 14,
    十五: 15,
    十六: 16,
    十七: 17,
    十八: 18
  };
  var stringToPieceTypeMap = {
    王: PieceType.KING,
    玉: PieceType.KING,
    飛: PieceType.ROOK,
    龍: PieceType.DRAGON,
    竜: PieceType.DRAGON,
    角: PieceType.BISHOP,
    馬: PieceType.HORSE,
    金: PieceType.GOLD,
    銀: PieceType.SILVER,
    成銀: PieceType.PROM_SILVER,
    全: PieceType.PROM_SILVER,
    桂: PieceType.KNIGHT,
    成桂: PieceType.PROM_KNIGHT,
    圭: PieceType.PROM_KNIGHT,
    香: PieceType.LANCE,
    成香: PieceType.PROM_LANCE,
    杏: PieceType.PROM_LANCE,
    歩: PieceType.PAWN,
    と: PieceType.PROM_PAWN
  };
  function stringToNumber(s) {
    return stringToNumberMap[s];
  }
  function stringToPieceType(piece) {
    return stringToPieceTypeMap[piece];
  }
  var kanjiNumberStrings = [
    "一",
    "二",
    "三",
    "四",
    "五",
    "六",
    "七",
    "八",
    "九",
    "十",
    "十一",
    "十二",
    "十三",
    "十四",
    "十五",
    "十六",
    "十七",
    "十八"
  ];
  var fileStrings = ["１", "２", "３", "４", "５", "６", "７", "８", "９"];
  function numberToKanji(n) {
    return kanjiNumberStrings[n - 1];
  }
  function fileToMultiByteChar(file) {
    return fileStrings[file - 1];
  }
  function rankToKanji(rank) {
    return kanjiNumberStrings[rank - 1];
  }
  var pieceTypeToStringForMoveMap = {
    king: "玉",
    rook: "飛",
    dragon: "龍",
    bishop: "角",
    horse: "馬",
    gold: "金",
    silver: "銀",
    promSilver: "成銀",
    knight: "桂",
    promKnight: "成桂",
    lance: "香",
    promLance: "成香",
    pawn: "歩",
    promPawn: "と"
  };
  function pieceTypeToStringForMove(pieceType) {
    return pieceTypeToStringForMoveMap[pieceType];
  }
  var pieceTypeToStringForBoardMap = {
    king: "玉",
    rook: "飛",
    dragon: "龍",
    bishop: "角",
    horse: "馬",
    gold: "金",
    silver: "銀",
    promSilver: "全",
    knight: "桂",
    promKnight: "圭",
    lance: "香",
    promLance: "杏",
    pawn: "歩",
    promPawn: "と"
  };
  function pieceTypeToStringForBoard(pieceType) {
    return pieceTypeToStringForBoardMap[pieceType];
  }
  var specialMoveToDisplayStringMap = {
    [SpecialMoveType.START]: "開始局面",
    [SpecialMoveType.RESIGN]: "投了",
    [SpecialMoveType.INTERRUPT]: "中断",
    [SpecialMoveType.MAX_MOVES]: "最大手数",
    [SpecialMoveType.IMPASS]: "持将棋",
    [SpecialMoveType.DRAW]: "引き分け",
    [SpecialMoveType.REPETITION_DRAW]: "千日手",
    [SpecialMoveType.MATE]: "詰み",
    [SpecialMoveType.NO_MATE]: "不詰",
    [SpecialMoveType.TIMEOUT]: "切れ負け",
    [SpecialMoveType.FOUL_WIN]: "反則勝ち",
    [SpecialMoveType.FOUL_LOSE]: "反則負け",
    [SpecialMoveType.ENTERING_OF_KING]: "入玉",
    [SpecialMoveType.WIN_BY_DEFAULT]: "不戦勝",
    [SpecialMoveType.LOSE_BY_DEFAULT]: "不戦敗",
    [SpecialMoveType.TRY]: "トライ"
  };
  function formatSpecialMove(move, color) {
    if (typeof move !== "string" && !isKnownSpecialMove(move)) {
      return move.name;
    }
    const moveType = typeof move === "string" ? move : move.type;
    if (color !== void 0) {
      if (moveType === SpecialMoveType.FOUL_LOSE) {
        return color === Color.BLACK ? "先手の反則負け" : "後手の反則負け";
      } else if (moveType === SpecialMoveType.FOUL_WIN) {
        return color === Color.BLACK ? "後手の反則負け" : "先手の反則負け";
      }
    }
    return specialMoveToDisplayStringMap[moveType];
  }
  function getDirectionModifier(move, position) {
    const piece = new Piece(move.color, move.pieceType);
    const others = position.listAttackersByPiece(move.to, piece).filter((square) => {
      return !(move.from instanceof Square) || !square.equals(move.from);
    });
    if (move.from instanceof Square) {
      let ret = "";
      let myDir = move.from.directionTo(move.to);
      myDir = move.color === Color.BLACK ? myDir : reverseDirection(myDir);
      const myVDir = directionToVDirection(myDir);
      const myHDir = directionToHDirection(myDir);
      const otherDirs = others.map((square) => {
        const dir = square.directionTo(move.to);
        return move.color === Color.BLACK ? dir : reverseDirection(dir);
      });
      const vDirections = otherDirs.filter((dir) => directionToHDirection(dir) == myHDir).map((dir) => directionToVDirection(dir));
      const hDirections = otherDirs.filter((dir) => directionToVDirection(dir) == myVDir).map((dir) => directionToHDirection(dir));
      let noVertical = false;
      if (hDirections.length) {
        if (move.pieceType === PieceType.HORSE || move.pieceType === PieceType.DRAGON) {
          if (myHDir === HDirection.LEFT || myHDir === HDirection.NONE && hDirections[0] === HDirection.RIGHT) {
            ret += "右";
          } else if (myHDir === HDirection.RIGHT || myHDir === HDirection.NONE && hDirections[0] === HDirection.LEFT) {
            ret += "左";
          }
        } else {
          switch (myHDir) {
            case HDirection.LEFT:
              ret += "右";
              break;
            case HDirection.NONE:
              ret += "直";
              noVertical = true;
              break;
            case HDirection.RIGHT:
              ret += "左";
              break;
          }
        }
      }
      if (!noVertical && (vDirections.length || !hDirections.length && others.length)) {
        switch (myVDir) {
          case VDirection.DOWN:
            ret += "引";
            break;
          case VDirection.NONE:
            ret += "寄";
            break;
          case VDirection.UP:
            ret += "上";
            break;
        }
      }
      return ret;
    } else if (others.length) {
      return "打";
    }
    return "";
  }
  function formatMove(position, move, opt) {
    let ret = "";
    switch (move.color) {
      case Color.BLACK:
        ret += opt?.compatible ? "▲" : "☗";
        break;
      case Color.WHITE:
        ret += opt?.compatible ? "△" : "☖";
        break;
    }
    if (opt?.lastMove && opt.lastMove.to.equals(move.to)) {
      ret += "同　";
    } else {
      ret += fileToMultiByteChar(move.to.file);
      ret += rankToKanji(move.to.rank);
    }
    ret += pieceTypeToStringForMove(move.pieceType);
    ret += getDirectionModifier(move, position);
    if (move.from instanceof Square) {
      if (move.promote) {
        ret += "成";
      } else if (move.from instanceof Square && isPromotable(move.pieceType) && (isPromotableRank(move.color, move.from.rank) || isPromotableRank(move.color, move.to.rank))) {
        ret += "不成";
      }
    }
    return ret;
  }
  function formatPV(position, pv) {
    let ret = "";
    let lastMove;
    const p = position.clone();
    for (const move of pv) {
      ret += `${formatMove(p, move, {
        lastMove,
        compatible: true
      })}`;
      if (!p.doMove(move, { ignoreValidation: true })) {
        break;
      }
      lastMove = move;
    }
    return ret;
  }
  var moveRegExp = /^[▲△▼▽☗☖]?([１２３４５６７８９一二三四五六七八九1-9]{2}|同)(王|玉|飛|龍|竜|角|馬|金|銀|成銀|全|桂|成桂|圭|香|成香|杏|歩|と)(左|直|右|)(引|寄|上|)(成|不成|打|)(\([1-9][1-9]\)|)/;
  var ignoredKI2MoveNames = /* @__PURE__ */ new Set([
    "中断",
    "投了",
    "持将棋",
    "千日手",
    "詰み",
    "詰",
    "不詰",
    "切れ負け",
    "反則勝ち",
    "反則負け",
    "入玉勝ち",
    "不戦勝",
    "不戦敗"
  ]);
  function parsePV(position, text) {
    return parseMoves(position, text)[0];
  }
  function parseMoves(position, text, lastMove) {
    const clean = text.replaceAll(/[\s\u3000]/g, "");
    const sections = [];
    let lastIndex = 0;
    for (let i = 1; i <= clean.length; i++) {
      const char = clean[i];
      if (!char || char === "▲" || char === "△" || char === "▼" || char === "▽" || char === "☗" || char === "☖") {
        sections.push(clean.substring(lastIndex, i));
        lastIndex = i;
      }
    }
    const p = position.clone();
    const pv = [];
    for (const section of sections) {
      if (ignoredKI2MoveNames.has(section.substring(1))) {
        break;
      }
      const result = moveRegExp.exec(section);
      if (!result) {
        return [pv, new InvalidMoveError(section)];
      }
      const toStr = result[1];
      const pieceType = stringToPieceType(result[2]);
      const horStr = result[3];
      const verStr = result[4];
      const promOrDropStr = result[5];
      const fromStr = result[6];
      let to;
      if (toStr.startsWith("同")) {
        if (pv.length > 0) {
          to = pv[pv.length - 1].to;
        } else if (lastMove) {
          to = lastMove.to;
        } else {
          return [pv, new InvalidMoveError(section)];
        }
      } else {
        const file = stringToNumber(toStr[0]);
        const rank = stringToNumber(toStr[1]);
        to = new Square(file, rank);
      }
      let from;
      if (promOrDropStr === "打") {
        from = pieceType;
      } else if (fromStr) {
        const file = stringToNumber(fromStr[1]);
        const rank = stringToNumber(fromStr[2]);
        from = new Square(file, rank);
      } else {
        let squares = p.listAttackersByPiece(to, new Piece(p.color, pieceType)).filter((square) => {
          let dir = square.directionTo(to);
          dir = p.color === Color.BLACK ? dir : reverseDirection(dir);
          const vDir = directionToVDirection(dir);
          const hDir = directionToHDirection(dir);
          if (verStr.indexOf("引") >= 0 && vDir !== VDirection.DOWN) {
            return false;
          }
          if (verStr.indexOf("寄") >= 0 && vDir !== VDirection.NONE) {
            return false;
          }
          if ((verStr.indexOf("上") >= 0 || verStr.indexOf("行") >= 0) && vDir !== VDirection.UP) {
            return false;
          }
          if (horStr.indexOf("直") >= 0 && (hDir !== HDirection.NONE || vDir !== VDirection.UP)) {
            return false;
          }
          if (pieceType === PieceType.HORSE || pieceType === PieceType.DRAGON) {
            if (horStr.indexOf("左") >= 0 && hDir === HDirection.LEFT) {
              return false;
            }
            if (horStr.indexOf("右") >= 0 && hDir === HDirection.RIGHT) {
              return false;
            }
          } else {
            if (horStr.indexOf("左") >= 0 && hDir !== HDirection.RIGHT) {
              return false;
            }
            if (horStr.indexOf("右") >= 0 && hDir !== HDirection.LEFT) {
              return false;
            }
          }
          return true;
        });
        if (squares.length === 2 && (pieceType === PieceType.HORSE || pieceType === PieceType.DRAGON)) {
          squares = squares.filter((square) => {
            let dir = square.directionTo(to);
            dir = p.color === Color.BLACK ? dir : reverseDirection(dir);
            const hDir = directionToHDirection(dir);
            return hDir !== HDirection.NONE;
          });
        }
        if (squares.length === 1) {
          from = squares[0];
        } else if (squares.length === 0 && p.hand(p.color).count(pieceType) !== 0) {
          from = pieceType;
        } else {
          return [pv, new InvalidMoveError(section)];
        }
      }
      let move = p.createMove(from, to);
      if (!move) {
        return [pv, new InvalidMoveError(section)];
      }
      if (promOrDropStr === "成") {
        move = move.withPromote();
      }
      if (!p.doMove(move, { ignoreValidation: true })) {
        return [pv, new InvalidMoveError(section)];
      }
      pv.push(move);
    }
    return [pv, void 0];
  }

  // ../dl/ahoshogi/package/node_modules/tsshogi/dist/esm/record.mjs
  var usenHandTable = {
    [PieceType.PAWN]: 81 + 10,
    [PieceType.LANCE]: 81 + 11,
    [PieceType.KNIGHT]: 81 + 12,
    [PieceType.SILVER]: 81 + 13,
    [PieceType.GOLD]: 81 + 9,
    [PieceType.BISHOP]: 81 + 14,
    [PieceType.ROOK]: 81 + 15,
    [PieceType.KING]: 81 + 8,
    [PieceType.PROM_PAWN]: 81 + 2,
    [PieceType.PROM_LANCE]: 81 + 3,
    [PieceType.PROM_KNIGHT]: 81 + 4,
    [PieceType.PROM_SILVER]: 81 + 5,
    [PieceType.HORSE]: 81 + 6,
    [PieceType.DRAGON]: 81 + 7
  };
  var usenHandReverseTable = {
    [81 + 10]: PieceType.PAWN,
    [81 + 11]: PieceType.LANCE,
    [81 + 12]: PieceType.KNIGHT,
    [81 + 13]: PieceType.SILVER,
    [81 + 9]: PieceType.GOLD,
    [81 + 14]: PieceType.BISHOP,
    [81 + 15]: PieceType.ROOK,
    [81 + 8]: PieceType.KING,
    [81 + 2]: PieceType.PROM_PAWN,
    [81 + 3]: PieceType.PROM_LANCE,
    [81 + 4]: PieceType.PROM_KNIGHT,
    [81 + 5]: PieceType.PROM_SILVER,
    [81 + 6]: PieceType.HORSE,
    [81 + 7]: PieceType.DRAGON
  };
  var RecordMetadataKey;
  (function(RecordMetadataKey2) {
    RecordMetadataKey2["TITLE"] = "title";
    RecordMetadataKey2["BLACK_NAME"] = "blackName";
    RecordMetadataKey2["WHITE_NAME"] = "whiteName";
    RecordMetadataKey2["SHITATE_NAME"] = "shitateName";
    RecordMetadataKey2["UWATE_NAME"] = "uwateName";
    RecordMetadataKey2["BLACK_SHORT_NAME"] = "blackShortName";
    RecordMetadataKey2["WHITE_SHORT_NAME"] = "whiteShortName";
    RecordMetadataKey2["START_DATETIME"] = "startDatetime";
    RecordMetadataKey2["END_DATETIME"] = "endDatetime";
    RecordMetadataKey2["DATE"] = "date";
    RecordMetadataKey2["TOURNAMENT"] = "tournament";
    RecordMetadataKey2["STRATEGY"] = "strategy";
    RecordMetadataKey2["TIME_LIMIT"] = "timeLimit";
    RecordMetadataKey2["BLACK_TIME_LIMIT"] = "blackTimeLimit";
    RecordMetadataKey2["WHITE_TIME_LIMIT"] = "whiteTimeLimit";
    RecordMetadataKey2["BYOYOMI"] = "byoyomi";
    RecordMetadataKey2["TIME_SPENT"] = "timeSpent";
    RecordMetadataKey2["MAX_MOVES"] = "maxMoves";
    RecordMetadataKey2["JISHOGI"] = "jishogi";
    RecordMetadataKey2["PLACE"] = "place";
    RecordMetadataKey2["POSTED_ON"] = "postedOn";
    RecordMetadataKey2["NOTE"] = "note";
    RecordMetadataKey2["SCOREKEEPER"] = "scorekeeper";
    RecordMetadataKey2["OPUS_NO"] = "opusNo";
    RecordMetadataKey2["OPUS_NAME"] = "opusName";
    RecordMetadataKey2["AUTHOR"] = "author";
    RecordMetadataKey2["PUBLISHED_BY"] = "publishedBy";
    RecordMetadataKey2["PUBLISHED_AT"] = "publishedAt";
    RecordMetadataKey2["SOURCE"] = "source";
    RecordMetadataKey2["LENGTH"] = "length";
    RecordMetadataKey2["INTEGRITY"] = "integrity";
    RecordMetadataKey2["CATEGORY"] = "category";
    RecordMetadataKey2["AWARD"] = "award";
  })(RecordMetadataKey || (RecordMetadataKey = {}));
  function getBlackPlayerName(metadata) {
    return metadata.getStandardMetadata(RecordMetadataKey.BLACK_NAME) || metadata.getStandardMetadata(RecordMetadataKey.BLACK_SHORT_NAME) || metadata.getStandardMetadata(RecordMetadataKey.SHITATE_NAME);
  }
  function getWhitePlayerName(metadata) {
    return metadata.getStandardMetadata(RecordMetadataKey.WHITE_NAME) || metadata.getStandardMetadata(RecordMetadataKey.WHITE_SHORT_NAME) || metadata.getStandardMetadata(RecordMetadataKey.UWATE_NAME);
  }
  function getBlackPlayerNamePreferShort(metadata) {
    return metadata.getStandardMetadata(RecordMetadataKey.BLACK_SHORT_NAME) || metadata.getStandardMetadata(RecordMetadataKey.BLACK_NAME) || metadata.getStandardMetadata(RecordMetadataKey.SHITATE_NAME);
  }
  function getWhitePlayerNamePreferShort(metadata) {
    return metadata.getStandardMetadata(RecordMetadataKey.WHITE_SHORT_NAME) || metadata.getStandardMetadata(RecordMetadataKey.WHITE_NAME) || metadata.getStandardMetadata(RecordMetadataKey.UWATE_NAME);
  }
  var RecordMetadata = class {
    standard = /* @__PURE__ */ new Map();
    custom = /* @__PURE__ */ new Map();
    /**
     * 定義済みのメタデータのキーの一覧を取得します。
     */
    get standardMetadataKeys() {
      return this.standard.keys();
    }
    /**
     * 定義済みのメタデータを取得します。
     * @param key
     */
    getStandardMetadata(key) {
      return this.standard.get(key);
    }
    /**
     * 定義済みのメタデータを設定します。
     * @param key
     * @param value
     */
    setStandardMetadata(key, value) {
      if (value) {
        this.standard.set(key, value);
      } else {
        this.standard.delete(key);
      }
    }
    /**
     * カスタムメタデータのキーの一覧を取得します。
     */
    get customMetadataKeys() {
      return this.custom.keys();
    }
    /**
     * カスタムメタデータを取得します。
     * @param key
     */
    getCustomMetadata(key) {
      return this.custom.get(key);
    }
    /**
     * カスタムメタデータを設定します。
     * @param key
     * @param value
     */
    setCustomMetadata(key, value) {
      if (value) {
        this.custom.set(key, value);
      } else {
        this.custom.delete(key);
      }
    }
  };
  function copyNodeMetadata(source, target) {
    target.comment = source.comment;
    target.bookmark = source.bookmark;
    target.customData = source.customData;
    target.setElapsedMs(source.elapsedMs);
  }
  var NodeImpl = class _NodeImpl {
    ply;
    prev;
    branchIndex;
    activeBranch;
    nextColor;
    move;
    isCheck;
    displayText;
    sfen;
    next = null;
    branch = null;
    comment = "";
    customData;
    elapsedMs = 0;
    totalElapsedMs = 0;
    bookmark = "";
    constructor(ply, prev, branchIndex, activeBranch, nextColor, move, isCheck, displayText, sfen) {
      this.ply = ply;
      this.prev = prev;
      this.branchIndex = branchIndex;
      this.activeBranch = activeBranch;
      this.nextColor = nextColor;
      this.move = move;
      this.isCheck = isCheck;
      this.displayText = displayText;
      this.sfen = sfen;
    }
    get timeText() {
      const elapsed = millisecondsToMSS(this.elapsedMs);
      const totalElapsed = millisecondsToHHMMSS(this.totalElapsedMs);
      return `${elapsed} / ${totalElapsed}`;
    }
    get hasBranch() {
      return !!this.prev && !!this.prev.next && !!this.prev.next.branch;
    }
    get isFirstBranch() {
      return !this.prev || this.prev.next === this;
    }
    get isLastMove() {
      if (!this.next) {
        return true;
      }
      for (let p = this.next; p; p = p.branch) {
        if (p.move instanceof Move) {
          return false;
        }
      }
      return true;
    }
    updateTotalElapsedMs() {
      this.totalElapsedMs = this.elapsedMs;
      if (this.prev && this.prev.prev) {
        this.totalElapsedMs += this.prev.prev.totalElapsedMs;
      }
    }
    setElapsedMs(elapsedMs) {
      this.elapsedMs = elapsedMs;
      this.updateTotalElapsedMs();
      let p = this.next;
      const stack = [];
      while (p) {
        p.updateTotalElapsedMs();
        if (p.branch) {
          stack.push(p.branch);
        }
        if (p.next) {
          p = p.next;
        } else {
          p = stack.pop() || null;
        }
      }
    }
    static newRootEntry(position) {
      return new _NodeImpl(
        0,
        // ply
        null,
        // prev
        0,
        // branchIndex
        true,
        // activeBranch
        position.color,
        // color
        specialMove(SpecialMoveType.START),
        // move
        false,
        // isCheck
        "開始局面",
        // displayText
        position.sfen
      );
    }
  };
  var Record = class _Record {
    metadata;
    _initialPosition;
    _position;
    _first;
    _current;
    repetitionCounts = {};
    repetitionStart = {};
    onChangePosition = () => {
    };
    onClear = () => {
    };
    onAddNode = () => {
    };
    onRemoveNode = () => {
    };
    constructor(position) {
      this.metadata = new RecordMetadata();
      this._initialPosition = position ? position.clone() : new Position();
      this._position = this.initialPosition.clone();
      this._first = NodeImpl.newRootEntry(this._initialPosition);
      this._current = this._first;
      this.incrementRepetition();
    }
    /**
     * 初期局面を返します。
     */
    get initialPosition() {
      return this._initialPosition;
    }
    /**
     * 現在の局面を返します。
     */
    get position() {
      return this._position;
    }
    /**
     * 初期局面のノードを返します。
     * このノードには必ず SpecialMoveType.START が設定されます。
     * first.next が1手目に該当します。
     */
    get first() {
      return this._first;
    }
    /**
     * 現在の局面のノードを返します。
     */
    get current() {
      return this._current;
    }
    /**
     * アクティブな経路の指し手の一覧を返します。
     */
    get moves() {
      const moves = this.movesBefore;
      for (let p = this._current.next; p; p = p.next) {
        while (!p.activeBranch) {
          p = p.branch;
        }
        moves.push(p);
      }
      return moves;
    }
    /**
     * 現在の局面までの指し手の一覧を返します。
     */
    get movesBefore() {
      return this._movesBefore;
    }
    get _movesBefore() {
      const moves = new Array();
      moves.unshift(this._current);
      for (let p = this._current.prev; p; p = p.prev) {
        moves.unshift(p);
      }
      return moves;
    }
    /**
     * アクティブな経路の総手数を返します。
     */
    get length() {
      let len = this._current.ply;
      for (let p = this._current.next; p; p = p.next) {
        while (!p.activeBranch) {
          p = p.branch;
        }
        len = p.ply;
      }
      return len;
    }
    /**
     * 最初の兄弟ノードを返します。
     */
    get branchBegin() {
      return this._current.prev ? this._current.prev.next : this._current;
    }
    /**
     * 指定した局面で棋譜を初期化します。
     * @param position
     */
    clear(position) {
      this.metadata = new RecordMetadata();
      if (position) {
        this._initialPosition = position.clone();
      }
      this._position = this.initialPosition.clone();
      this._first = NodeImpl.newRootEntry(this._initialPosition);
      this._current = this._first;
      this.repetitionCounts = {};
      this.repetitionStart = {};
      this.incrementRepetition();
      this.onClear(this._initialPosition);
      this.onChangePosition();
    }
    /**
     * 1手前に戻ります。
     */
    goBack() {
      if (this._goBack()) {
        this.onChangePosition();
        return true;
      }
      return false;
    }
    _goBack() {
      if (this._current.prev) {
        if (this._current.move instanceof Move) {
          this.decrementRepetition();
          this._position.undoMove(this._current.move);
        }
        this._current = this._current.prev;
        return true;
      }
      return false;
    }
    /**
     * 1手先に進みます。
     */
    goForward() {
      if (this._goForward()) {
        this.onChangePosition();
        return true;
      }
      return false;
    }
    _goForward() {
      if (this._current.next) {
        this._current = this._current.next;
        while (!this._current.activeBranch) {
          this._current = this._current.branch;
        }
        if (this._current.move instanceof Move) {
          this._position.doMove(this._current.move, {
            ignoreValidation: true
          });
          this.incrementRepetition();
        }
        return true;
      }
      return false;
    }
    /**
     * アクティブな経路上で指定した手数まで移動します。
     * @param ply
     */
    goto(ply) {
      const orgPly = this._current.ply;
      this._goto(ply);
      if (orgPly !== this._current.ply) {
        this.onChangePosition();
      }
    }
    gotoNode(node) {
      const variation = [];
      let first = node;
      for (let p = node; p.prev; p = p.prev) {
        variation.unshift(p);
        first = p.prev;
      }
      if (this.first !== first) {
        return false;
      }
      const orgNode = this._current;
      this._goto(0);
      for (const p of variation) {
        this._goForward();
        this._switchBranchByIndex(p.branchIndex);
      }
      if (orgNode !== this._current) {
        this.onChangePosition();
      }
      return true;
    }
    _goto(ply) {
      while (ply < this._current.ply) {
        if (!this._goBack()) {
          break;
        }
      }
      while (ply > this._current.ply) {
        if (!this._goForward()) {
          break;
        }
      }
    }
    /**
     * 全ての分岐選択を初期化して最初のノードをアクティブにします。
     */
    resetAllBranchSelection() {
      let confluence = this._current;
      for (let node = this._current; node.prev; node = node.prev) {
        if (!node.isFirstBranch) {
          confluence = node.prev;
        }
      }
      this._forEach((node) => {
        node.activeBranch = node.isFirstBranch;
      });
      if (this._current !== confluence) {
        while (this._current !== confluence) {
          this._goBack();
        }
        this.onChangePosition();
      }
    }
    /**
     * インデクスを指定して兄弟ノードを選択します。
     * @param index
     */
    switchBranchByIndex(index) {
      if (this.current.branchIndex === index) {
        return true;
      }
      if (!this._switchBranchByIndex(index)) {
        return false;
      }
      this.onChangePosition();
      return true;
    }
    _switchBranchByIndex(index) {
      if (this.current.branchIndex === index) {
        return true;
      }
      if (!this._current.prev) {
        return false;
      }
      let ok = false;
      for (let p = this._current.prev.next; p; p = p.branch) {
        if (p.branchIndex === index) {
          p.activeBranch = true;
          if (this._current.move instanceof Move) {
            this.decrementRepetition();
            this._position.undoMove(this._current.move);
          }
          this._current = p;
          if (this._current.move instanceof Move) {
            this._position.doMove(this._current.move, {
              ignoreValidation: true
            });
            this.incrementRepetition();
          }
          ok = true;
        } else {
          p.activeBranch = false;
        }
      }
      if (!ok) {
        this._current.activeBranch = true;
      }
      return ok;
    }
    /**
     * 指し手を追加して1手先に進みます。
     * 現在のノードが特殊な指し手(ex. 投了)の場合は前のノードに戻ってから追加します。
     * 既に同じ指し手が存在する場合はそのノードへ移動します。
     */
    append(move, opt) {
      if (this._append(move, opt)) {
        this.onChangePosition();
        return true;
      }
      return false;
    }
    _append(move, opt) {
      if (typeof move === "string") {
        move = specialMove(move);
      }
      const lastMove = this.current.move instanceof Move ? this.current.move : void 0;
      const displayText = move instanceof Move ? formatMove(this.position, move, { lastMove }) : formatSpecialMove(move, this.current.nextColor);
      let isCheck = false;
      if (move instanceof Move) {
        if (!this._position.doMove(move, opt)) {
          return false;
        }
        isCheck = this.position.checked;
      }
      if (this._current !== this.first && !(this._current.move instanceof Move)) {
        this._goBack();
      }
      if (move instanceof Move) {
        this.incrementRepetition(this._current.ply + 1);
      }
      if (!this._current.next) {
        this._current.next = new NodeImpl(
          this._current.ply + 1,
          // number
          this._current,
          // prev
          0,
          // branchIndex
          true,
          // activeBranch
          this.position.color,
          // nextColor
          move,
          isCheck,
          displayText,
          this.position.sfen
        );
        this._current = this._current.next;
        this._current.setElapsedMs(0);
        this.onAddNode(this._current);
        return true;
      }
      let p;
      for (p = this._current.next; p; p = p.branch) {
        p.activeBranch = false;
      }
      let lastBranch = this._current.next;
      for (p = this._current.next; p; p = p.branch) {
        if (areSameMoves(move, p.move)) {
          this._current = p;
          this._current.activeBranch = true;
          return true;
        }
        lastBranch = p;
      }
      this._current = new NodeImpl(
        this._current.ply + 1,
        // number
        this._current,
        // prev
        lastBranch.branchIndex + 1,
        // branchIndex
        true,
        // activeBranch
        this.position.color,
        // nextColor
        move,
        isCheck,
        displayText,
        this.position.sfen
      );
      this._current.setElapsedMs(0);
      lastBranch.branch = this._current;
      this.onAddNode(this._current);
      return true;
    }
    /**
     * 次の兄弟ノードと順序を入れ替えます。
     */
    swapWithNextBranch() {
      if (!this._current.branch) {
        return false;
      }
      return _Record.swapWithPreviousBranch(this._current.branch);
    }
    /**
     * 前の兄弟ノードと順序を入れ替えます。
     */
    swapWithPreviousBranch() {
      return _Record.swapWithPreviousBranch(this._current);
    }
    static swapWithPreviousBranch(target) {
      const prev = target.prev;
      if (!prev || !prev.next || prev.next == target) {
        return false;
      }
      if (prev.next.branch === target) {
        const pair = prev.next;
        pair.branch = target.branch;
        target.branch = pair;
        prev.next = target;
        [target.branchIndex, pair.branchIndex] = [pair.branchIndex, target.branchIndex];
        return true;
      }
      for (let p = prev.next; p.branch; p = p.branch) {
        if (p.branch.branch === target) {
          const pair = p.branch;
          pair.branch = target.branch;
          target.branch = pair;
          p.branch = target;
          [target.branchIndex, pair.branchIndex] = [pair.branchIndex, target.branchIndex];
          return true;
        }
      }
      return false;
    }
    /**
     * 現在の指し手を削除します。
     */
    removeCurrentMove() {
      const target = this._current;
      if (!this.goBack()) {
        return this.removeNextMove();
      }
      this.onRemoveSubTree(target);
      if (this._current.next === target) {
        this._current.next = target.branch;
      } else {
        for (let p = this._current.next; p; p = p.branch) {
          if (p.branch === target) {
            p.branch = target.branch;
            break;
          }
        }
      }
      let branchIndex = 0;
      for (let p = this._current.next; p; p = p.branch) {
        p.branchIndex = branchIndex;
        branchIndex += 1;
      }
      if (this._current.next) {
        this._current.next.activeBranch = true;
      }
      this.onChangePosition();
      return true;
    }
    /**
     * 後続の手を全て削除します。
     */
    removeNextMove() {
      if (this._current.next) {
        for (let p = this.current.next; p; p = p.branch) {
          this.onRemoveSubTree(p);
        }
        this._current.next = null;
        return true;
      }
      return false;
    }
    onRemoveSubTree(root) {
      let p = root;
      while (p) {
        if (p.next) {
          p = p.next;
          continue;
        }
        this.onRemoveNode(p);
        if (p === root) {
          return;
        }
        while (!p.branch) {
          if (!p.prev) {
            return;
          }
          p = p.prev;
          this.onRemoveNode(p);
          if (p === root) {
            return;
          }
        }
        p = p.branch;
      }
    }
    /**
     * 棋譜をマージします。
     * 経過時間やコメント、しおりが両方にある場合は自分の側を優先します。
     * 初期局面が異なる場合はマージできません。
     * @param record
     */
    merge(record) {
      if (this.initialPosition.sfen !== record.initialPosition.sfen) {
        return false;
      }
      const path = this.movesBefore;
      this._goto(0);
      this.mergeIntoCurrentPosition(record);
      for (let i = 1; i < path.length; i++) {
        this._append(path[i].move, { ignoreValidation: true });
      }
      return true;
    }
    /**
     * 棋譜を現在の局面からのサブツリーとしてマージします。
     * 経過時間やコメント、しおりが両方にある場合は自分の側を優先します。
     * 開始局面が一致していなくてもマージできますが、指し手が挿入不能な場合その子ノードは無視されます。
     * @param record
     */
    mergeIntoCurrentPosition(record, option) {
      const begin = this._current.ply;
      let errorPly = null;
      let successCount = 0;
      let skipCount = 0;
      record.forEach((node) => {
        if (node.ply === 0) {
          return;
        }
        const ply = begin + node.ply - 1;
        if (errorPly !== null && ply > errorPly) {
          skipCount++;
          return;
        }
        this._goto(ply);
        if (!this._append(node.move, option)) {
          errorPly = ply;
          skipCount++;
          return;
        }
        errorPly = null;
        successCount++;
        if (node.elapsedMs && !this.current.elapsedMs) {
          this.current.setElapsedMs(node.elapsedMs);
        }
        if (node.comment && !this.current.comment) {
          this.current.comment = node.comment;
        }
        if (node.bookmark && !this.current.bookmark) {
          this.current.bookmark = node.bookmark;
        }
        if (node.customData && !this.current.customData) {
          this.current.customData = node.customData;
        }
      });
      this._goto(begin);
      return { successCount, skipCount };
    }
    /**
     * 指定したしおりがある局面まで移動します。
     * @param bookmark
     */
    jumpToBookmark(bookmark) {
      if (this._current.bookmark === bookmark) {
        return true;
      }
      const node = this.find((node2) => node2.bookmark === bookmark);
      if (!node) {
        return false;
      }
      const route = [];
      for (let p = node; p; p = p.prev) {
        route[p.ply] = p;
      }
      while (this._current !== route[this._current.ply]) {
        this.goBack();
      }
      while (route.length > this._current.ply + 1) {
        this.append(route[this._current.ply + 1].move);
      }
      this.onChangePosition();
      return true;
    }
    incrementRepetition(ply) {
      const sfen = this.position.sfen;
      if (this.repetitionCounts[sfen]) {
        this.repetitionCounts[sfen] += 1;
      } else {
        this.repetitionCounts[sfen] = 1;
        this.repetitionStart[sfen] = ply ?? this.current.ply;
      }
    }
    decrementRepetition() {
      const sfen = this.position.sfen;
      this.repetitionCounts[sfen] -= 1;
      if (this.repetitionCounts[sfen] === 0) {
        delete this.repetitionCounts[sfen];
        delete this.repetitionStart[sfen];
      }
    }
    /**
     * 千日手かどうかを判定します。
     * 現在の局面が4回目以上の同一局面である場合に true を返します。
     */
    get repetition() {
      return this.repetitionCounts[this.position.sfen] >= 4;
    }
    /**
     * 現在の局面まで(Record.current着手後を含む)に指定された局面が何回現れたかを返します。
     * @param position
     */
    getRepetitionCount(position) {
      return this.repetitionCounts[position.sfen] || 0;
    }
    /**
     * 連続王手の千日手かどうかを判定します。
     * 現在の局面が4回目以上の同一局面であり、かつ同一局面が最初に出現したときから一方の王手が連続している場合に true を返します。
     */
    get perpetualCheck() {
      if (!this.repetition) {
        return null;
      }
      const sfen = this.position.sfen;
      const since = this.repetitionStart[sfen];
      let black = true;
      let white = true;
      let color = this.position.color;
      for (let p = this.current; p && p.ply >= since; p = p.prev) {
        color = reverseColor(color);
        if (p.isCheck) {
          continue;
        }
        if (color === Color.BLACK) {
          black = false;
        } else {
          white = false;
        }
      }
      return black ? Color.BLACK : white ? Color.WHITE : null;
    }
    /**
     * getUSI をオプション無しで呼び出した場合と同じ値を返します。
     */
    get usi() {
      return this.getUSI();
    }
    /**
     * USI形式の文字列を返します。
     * @param opts
     */
    getUSI(opts) {
      const sfen = this.initialPosition.sfen;
      const useStartpos = opts?.startpos !== false && sfen === InitialPositionSFEN.STANDARD;
      const position = "position " + (useStartpos ? "startpos" : "sfen " + this.initialPosition.sfen);
      const moves = [];
      for (let p = this.first; ; p = p.next) {
        while (!p.activeBranch) {
          p = p.branch;
        }
        if (p.move instanceof Move) {
          moves.push(p.move.usi);
        } else if (opts?.resign && p.move.type === SpecialMoveType.RESIGN) {
          moves.push("resign");
        } else if (opts?.repDraw && p.move.type === SpecialMoveType.REPETITION_DRAW) {
          moves.push("rep_draw");
        } else if (opts?.draw && p.move.type === SpecialMoveType.DRAW) {
          moves.push("draw");
        } else if (opts?.timeout && p.move.type === SpecialMoveType.TIMEOUT) {
          moves.push("timeout");
        } else if (opts?.break && p.move.type === SpecialMoveType.INTERRUPT) {
          moves.push("break");
        } else if (opts?.win && p.move.type === SpecialMoveType.ENTERING_OF_KING) {
          moves.push("win");
        }
        if (!p.next || !opts?.allMoves && p === this.current) {
          break;
        }
      }
      if (moves.length === 0) {
        return position;
      }
      return [position, "moves"].concat(moves).join(" ");
    }
    /**
     * 現在の局面のSFEN形式の文字列を返します。
     */
    get sfen() {
      return this.position.getSFEN(this._current.ply + 1);
    }
    /**
     * USEN (Url Safe sfen-Extended Notation) 形式の文字列を返します。
     * https://www.slideshare.net/slideshow/scalajs-web/92707205#15
     * @returns [usen, branchIndex]
     */
    get usen() {
      const sfen = this.initialPosition.sfen;
      let usen = sfen === InitialPositionSFEN.STANDARD ? "" : sfen.replace(/ 1$/, "").replace(/\//g, "_").replace(/ /g, ".").replace(/\+/g, "z");
      let moves = "0.";
      let special = "";
      let lastPly = 0;
      let bi = 0;
      let branchIndex = 0;
      this.forEach((node) => {
        if (node.ply === 0) {
          return;
        }
        const move = node.move;
        if (lastPly + 1 !== node.ply) {
          usen += `~${moves}.${special}`;
          moves = `${node.ply - 1}.`;
          bi++;
        }
        if (this.current === node) {
          branchIndex = bi;
        }
        if (!(move instanceof Move)) {
          switch (move.type) {
            case SpecialMoveType.RESIGN:
              special = "r";
              break;
            case SpecialMoveType.TIMEOUT:
              special = "t";
              break;
            case SpecialMoveType.MAX_MOVES:
            case SpecialMoveType.IMPASS:
            case SpecialMoveType.DRAW:
              special = "j";
              break;
            default:
              special = "p";
              break;
          }
          return;
        }
        const from = move.from instanceof Square ? (move.from.rank - 1) * 9 + (move.from.file - 1) : usenHandTable[move.from];
        const to = (move.to.rank - 1) * 9 + (move.to.file - 1);
        const m = (from * 81 + to) * 2 + (move.promote ? 1 : 0);
        moves += m.toString(36).padStart(3, "0");
        lastPly = node.ply;
      });
      usen += `~${moves}.${special}`;
      return [usen, branchIndex];
    }
    /**
     * しおりの一覧を返します。
     */
    get bookmarks() {
      const bookmarks = [];
      const existed = {};
      this.forEach((node) => {
        if (node.bookmark && !existed[node.bookmark]) {
          bookmarks.push(node.bookmark);
          existed[node.bookmark] = true;
        }
      });
      return bookmarks;
    }
    // 深さ優先で全てのノードを訪問します。
    forEach(handler) {
      this._forEach(handler);
    }
    _forEach(handler) {
      this.find((node) => {
        handler(node);
        return false;
      });
    }
    find(handler) {
      let p = this._first;
      while (true) {
        if (handler(p)) {
          return p;
        }
        if (p.next) {
          p = p.next;
          continue;
        }
        while (!p.branch) {
          if (!p.prev) {
            return null;
          }
          p = p.prev;
        }
        p = p.branch;
      }
    }
    getSubtree() {
      const subtree = new _Record(this.position);
      for (const key of Object.values(RecordMetadataKey)) {
        const value = this.metadata.getStandardMetadata(key);
        if (value) {
          subtree.metadata.setStandardMetadata(key, value);
        }
      }
      for (const key of this.metadata.customMetadataKeys) {
        const value = this.metadata.getCustomMetadata(key);
        if (value) {
          subtree.metadata.setCustomMetadata(key, value);
        }
      }
      let p = this.current;
      copyNodeMetadata(p, subtree.current);
      if (!p.next) {
        return subtree;
      }
      p = p.next;
      while (true) {
        subtree.append(p.move, { ignoreValidation: true });
        copyNodeMetadata(p, subtree.current);
        if (p.next) {
          p = p.next;
          continue;
        }
        while (!p.branch) {
          if (!p.prev || p.prev === this.current) {
            subtree.goto(0);
            return subtree;
          }
          subtree.goBack();
          p = p.prev;
        }
        subtree.goBack();
        p = p.branch;
      }
    }
    on(event, handler) {
      switch (event) {
        case "changePosition":
          this.onChangePosition = handler;
          break;
        case "clear":
          this.onClear = handler;
          break;
        case "addNode":
          this.onAddNode = handler;
          break;
        case "removeNode":
          this.onRemoveNode = handler;
          break;
      }
    }
    /**
     * USI形式の文字列から棋譜を読み込みます。
     * @param data
     */
    static newByUSI(data) {
      const positionStartpos = "position startpos";
      const startpos = "startpos";
      const prefixPositionStartpos = "position startpos ";
      const prefixPositionSFEN = "position sfen ";
      const prefixStartpos = "startpos ";
      const prefixSFEN = "sfen ";
      const prefixMoves = "moves ";
      if (data === positionStartpos || data === startpos) {
        return new _Record();
      } else if (data.startsWith(prefixPositionStartpos)) {
        return _Record.newByUSIFromMoves(data.slice(prefixPositionStartpos.length));
      } else if (data.startsWith(prefixPositionSFEN)) {
        return _Record.newByUSIFromSFEN(data.slice(prefixPositionSFEN.length));
      } else if (data.startsWith(prefixStartpos)) {
        return _Record.newByUSIFromMoves(data.slice(prefixStartpos.length));
      } else if (data.startsWith(prefixSFEN)) {
        return _Record.newByUSIFromSFEN(data.slice(prefixSFEN.length));
      } else if (data.startsWith(prefixMoves)) {
        return _Record.newByUSIFromMoves(data);
      } else {
        return new InvalidUSIError(data);
      }
    }
    static newByUSIFromSFEN(data) {
      const sections = data.split(" ");
      if (sections.length < 3) {
        return new InvalidUSIError(data);
      }
      const movesIndex = sections.length === 3 || sections[3] === "moves" ? 3 : 4;
      const position = Position.newBySFEN(sections.slice(0, movesIndex).join(" "));
      if (!position) {
        return new InvalidUSIError(data);
      }
      return _Record.newByUSIFromMoves(sections.slice(movesIndex).join(" "), position);
    }
    static newByUSIFromMoves(data, position) {
      const record = new _Record(position);
      if (data.length === 0) {
        return record;
      }
      const sections = data.split(" ");
      if (sections[0] !== "moves") {
        return new InvalidUSIError(data);
      }
      for (let i = 1; i < sections.length; i++) {
        if (sections[i] === "resign") {
          record.append(SpecialMoveType.RESIGN);
          break;
        } else if (sections[i] === "rep_draw") {
          record.append(SpecialMoveType.REPETITION_DRAW);
          break;
        } else if (sections[i] === "draw") {
          record.append(SpecialMoveType.DRAW);
          break;
        } else if (sections[i] === "timeout") {
          record.append(SpecialMoveType.TIMEOUT);
          break;
        } else if (sections[i] === "break") {
          record.append(SpecialMoveType.INTERRUPT);
          break;
        } else if (sections[i] === "win") {
          record.append(SpecialMoveType.ENTERING_OF_KING);
          break;
        }
        const parsed = parseUSIMove(sections[i]);
        if (!parsed) {
          break;
        }
        let move = record.position.createMove(parsed.from, parsed.to);
        if (!move) {
          return new InvalidMoveError(sections[i]);
        }
        if (parsed.promote) {
          move = move.withPromote();
        }
        record.append(move, { ignoreValidation: true });
      }
      return record;
    }
    /**
     * USEN (Url Safe sfen-Extended Notation) 形式の文字列から棋譜を読み込みます。
     * https://www.slideshare.net/slideshow/scalajs-web/92707205#15
     */
    static newByUSEN(usen, branchIndex, ply) {
      const sections = usen.split("~");
      if (sections.length < 2) {
        return new Error("USEN must have at least 2 sections.");
      }
      const sfen = sections[0].replace(/_/g, "/").replace(/\./g, " ").replace(/z/g, "+");
      const position = sfen === "" ? new Position() : Position.newBySFEN(sfen + " 1");
      if (!position) {
        return new Error("Invalid SFEN in USEN.");
      }
      const record = new _Record(position);
      let activeNode = record.first;
      for (let si = 1; si < sections.length; si++) {
        const [n, moves, special] = sections[si].split(".");
        if (!/[0-9]+/.test(n)) {
          return new Error("Invalid USEN ply format.");
        }
        record.goto(parseInt(n));
        for (let i = 0; i < moves.length; i += 3) {
          const m = parseInt(moves.slice(i, i + 3), 36);
          const f = Math.floor(m / 162);
          const from = f < 81 ? new Square(f % 9 + 1, Math.floor(f / 9) + 1) : usenHandReverseTable[f];
          const t = Math.floor(m % 162 / 2);
          const to = new Square(t % 9 + 1, Math.floor(t / 9) + 1);
          const promote = m % 2 === 1;
          const move = record.position.createMove(from, to);
          if (!move) {
            return new Error("Invalid move in USEN.");
          }
          record.append(promote ? move.withPromote() : move, { ignoreValidation: true });
          if (si - 1 === branchIndex && record.current.ply === ply) {
            activeNode = record.current;
          }
        }
        if (special === "r") {
          record.append(specialMove(SpecialMoveType.RESIGN));
        } else if (special === "t") {
          record.append(specialMove(SpecialMoveType.TIMEOUT));
        } else if (special === "j") {
          record.append(specialMove(SpecialMoveType.IMPASS));
        } else if (special === "p") {
          record.append(specialMove(SpecialMoveType.INTERRUPT));
        }
        if (si - 1 === branchIndex && record.current.ply === ply) {
          activeNode = record.current;
        }
      }
      if (activeNode === record.first) {
        record.goto(0);
      } else {
        const route = [];
        for (let p = activeNode; p; p = p.prev) {
          route[p.ply] = p;
        }
        while (record._current !== route[record._current.ply]) {
          record.goBack();
        }
        while (route.length > record._current.ply + 1) {
          record.append(route[record._current.ply + 1].move);
        }
      }
      return record;
    }
  };
  function getNextColorFromUSI(usi) {
    const sections = usi.trim().split(" ");
    const baseColor = sections[1] === "startpos" || sections[3] === "b" ? Color.BLACK : Color.WHITE;
    const firstMoveIndex = sections[1] === "startpos" ? sections[2] === "moves" ? 3 : 2 : sections[6] === "moves" ? 7 : 6;
    return (sections.length - firstMoveIndex) % 2 === 0 ? baseColor : reverseColor(baseColor);
  }

  // ../dl/ahoshogi/package/node_modules/tsshogi/dist/esm/helpers/string.mjs
  function appendLine(base, newLine) {
    return (base ? appendReturnIfNotExists(base) : "") + appendReturnIfNotExists(newLine);
  }
  function appendReturnIfNotExists(str) {
    return str + (str.endsWith("\n") ? "" : "\n");
  }

  // ../dl/ahoshogi/package/node_modules/tsshogi/dist/esm/kakinoki.mjs
  var KakinokiFormatType;
  (function(KakinokiFormatType2) {
    KakinokiFormatType2["KIF"] = "KIF";
    KakinokiFormatType2["KI2"] = "KI2";
  })(KakinokiFormatType || (KakinokiFormatType = {}));
  var metadataKeyMap = {
    先手: RecordMetadataKey.BLACK_NAME,
    後手: RecordMetadataKey.WHITE_NAME,
    下手: RecordMetadataKey.SHITATE_NAME,
    上手: RecordMetadataKey.UWATE_NAME,
    開始日時: RecordMetadataKey.START_DATETIME,
    終了日時: RecordMetadataKey.END_DATETIME,
    対局日: RecordMetadataKey.DATE,
    棋戦: RecordMetadataKey.TOURNAMENT,
    戦型: RecordMetadataKey.STRATEGY,
    表題: RecordMetadataKey.TITLE,
    持ち時間: RecordMetadataKey.TIME_LIMIT,
    秒読み: RecordMetadataKey.BYOYOMI,
    消費時間: RecordMetadataKey.TIME_SPENT,
    場所: RecordMetadataKey.PLACE,
    掲載: RecordMetadataKey.POSTED_ON,
    備考: RecordMetadataKey.NOTE,
    先手省略名: RecordMetadataKey.BLACK_SHORT_NAME,
    後手省略名: RecordMetadataKey.WHITE_SHORT_NAME,
    記録係: RecordMetadataKey.SCOREKEEPER,
    作品番号: RecordMetadataKey.OPUS_NO,
    作品名: RecordMetadataKey.OPUS_NAME,
    作者: RecordMetadataKey.AUTHOR,
    発表誌: RecordMetadataKey.PUBLISHED_BY,
    発表年月: RecordMetadataKey.PUBLISHED_AT,
    出典: RecordMetadataKey.SOURCE,
    手数: RecordMetadataKey.LENGTH,
    完全性: RecordMetadataKey.INTEGRITY,
    分類: RecordMetadataKey.CATEGORY,
    受賞: RecordMetadataKey.AWARD,
    // CSA 形式で規定されている項目
    先手持ち時間: RecordMetadataKey.BLACK_TIME_LIMIT,
    後手持ち時間: RecordMetadataKey.WHITE_TIME_LIMIT,
    最大手数: RecordMetadataKey.MAX_MOVES,
    持将棋: RecordMetadataKey.JISHOGI
  };
  function kakinokiToMetadataKey(key) {
    return metadataKeyMap[key];
  }
  var metadataNameMap = {
    [RecordMetadataKey.BLACK_NAME]: "先手",
    [RecordMetadataKey.WHITE_NAME]: "後手",
    [RecordMetadataKey.SHITATE_NAME]: "下手",
    [RecordMetadataKey.UWATE_NAME]: "上手",
    [RecordMetadataKey.START_DATETIME]: "開始日時",
    [RecordMetadataKey.END_DATETIME]: "終了日時",
    [RecordMetadataKey.DATE]: "対局日",
    [RecordMetadataKey.TOURNAMENT]: "棋戦",
    [RecordMetadataKey.STRATEGY]: "戦型",
    [RecordMetadataKey.TITLE]: "表題",
    [RecordMetadataKey.TIME_LIMIT]: "持ち時間",
    [RecordMetadataKey.BYOYOMI]: "秒読み",
    [RecordMetadataKey.TIME_SPENT]: "消費時間",
    [RecordMetadataKey.PLACE]: "場所",
    [RecordMetadataKey.POSTED_ON]: "掲載",
    [RecordMetadataKey.NOTE]: "備考",
    [RecordMetadataKey.BLACK_SHORT_NAME]: "先手省略名",
    [RecordMetadataKey.WHITE_SHORT_NAME]: "後手省略名",
    [RecordMetadataKey.SCOREKEEPER]: "記録係",
    [RecordMetadataKey.OPUS_NO]: "作品番号",
    [RecordMetadataKey.OPUS_NAME]: "作品名",
    [RecordMetadataKey.AUTHOR]: "作者",
    [RecordMetadataKey.PUBLISHED_BY]: "発表誌",
    [RecordMetadataKey.PUBLISHED_AT]: "発表年月",
    [RecordMetadataKey.SOURCE]: "出典",
    [RecordMetadataKey.LENGTH]: "手数",
    [RecordMetadataKey.INTEGRITY]: "完全性",
    [RecordMetadataKey.CATEGORY]: "分類",
    [RecordMetadataKey.AWARD]: "受賞",
    // CSA 形式で規定されている項目
    [RecordMetadataKey.BLACK_TIME_LIMIT]: "先手持ち時間",
    [RecordMetadataKey.WHITE_TIME_LIMIT]: "後手持ち時間",
    [RecordMetadataKey.MAX_MOVES]: "最大手数",
    [RecordMetadataKey.JISHOGI]: "持将棋"
  };
  function metadataKeyToKakinoki(key) {
    return metadataNameMap[key];
  }
  var LineType;
  (function(LineType3) {
    LineType3[LineType3["PROGRAM_COMMENT"] = 0] = "PROGRAM_COMMENT";
    LineType3[LineType3["METADATA"] = 1] = "METADATA";
    LineType3[LineType3["HANDICAP"] = 2] = "HANDICAP";
    LineType3[LineType3["BLACK_HAND"] = 3] = "BLACK_HAND";
    LineType3[LineType3["WHITE_HAND"] = 4] = "WHITE_HAND";
    LineType3[LineType3["BOARD"] = 5] = "BOARD";
    LineType3[LineType3["BLACK_TURN"] = 6] = "BLACK_TURN";
    LineType3[LineType3["WHITE_TURN"] = 7] = "WHITE_TURN";
    LineType3[LineType3["MOVE"] = 8] = "MOVE";
    LineType3[LineType3["MOVE2"] = 9] = "MOVE2";
    LineType3[LineType3["BRANCH"] = 10] = "BRANCH";
    LineType3[LineType3["COMMENT"] = 11] = "COMMENT";
    LineType3[LineType3["BOOKMARK"] = 12] = "BOOKMARK";
    LineType3[LineType3["END_OF_GAME"] = 13] = "END_OF_GAME";
    LineType3[LineType3["UNKNOWN"] = 14] = "UNKNOWN";
  })(LineType || (LineType = {}));
  var linePatterns = [
    {
      prefix: /^#/,
      type: LineType.PROGRAM_COMMENT,
      removePrefix: false,
      isPosition: false
    },
    {
      prefix: /^手合割[：:]/,
      type: LineType.HANDICAP,
      removePrefix: true,
      isPosition: true
    },
    {
      prefix: /^(先|下)手の持駒[：:]/,
      type: LineType.BLACK_HAND,
      removePrefix: true,
      isPosition: true
    },
    {
      prefix: /^(後|上)手の持駒[：:]/,
      type: LineType.WHITE_HAND,
      removePrefix: true,
      isPosition: true
    },
    {
      prefix: /^\|/,
      type: LineType.BOARD,
      removePrefix: false,
      isPosition: true
    },
    {
      prefix: /^(先|下)手番/,
      type: LineType.BLACK_TURN,
      removePrefix: false,
      isPosition: true
    },
    {
      prefix: /^(後|上)手番/,
      type: LineType.WHITE_TURN,
      removePrefix: false,
      isPosition: true
    },
    {
      prefix: /^ *[0-9]+ +/,
      type: LineType.MOVE,
      removePrefix: false,
      isPosition: false
    },
    {
      prefix: /^[ \u3000]*[▲△▼▽☗☖]/,
      type: LineType.MOVE2,
      removePrefix: false,
      isPosition: false
    },
    {
      prefix: /^[ \u3000]*変化[：:][ \u3000]*/,
      type: LineType.BRANCH,
      removePrefix: true,
      isPosition: false
    },
    {
      prefix: /^\*/,
      type: LineType.COMMENT,
      removePrefix: true,
      isPosition: false
    },
    {
      prefix: /^&/,
      type: LineType.BOOKMARK,
      removePrefix: true,
      isPosition: false
    },
    {
      prefix: /^まで、?([0-9]+手で)?/,
      type: LineType.END_OF_GAME,
      removePrefix: true,
      isPosition: false
    }
  ];
  function parseLine(line) {
    for (let i = 0; i < linePatterns.length; i++) {
      const pattern = linePatterns[i];
      const matched = line.match(pattern.prefix);
      if (matched) {
        const begin = pattern.removePrefix ? matched[0].length : 0;
        return {
          type: pattern.type,
          data: line.substring(begin),
          isPosition: pattern.isPosition,
          metadataKey: ""
        };
      }
    }
    const metadataPrefix = line.match(/^[^ ：:]+[：:]/);
    if (metadataPrefix) {
      const prefix = metadataPrefix[0];
      return {
        type: LineType.METADATA,
        data: line.substring(prefix.length),
        isPosition: false,
        metadataKey: prefix.substring(0, prefix.length - 1)
      };
    }
    return {
      type: LineType.UNKNOWN,
      data: line,
      isPosition: false,
      metadataKey: ""
    };
  }
  function readHandicap(position, data) {
    switch (data.trim()) {
      case "平手":
        position.resetBySFEN(InitialPositionSFEN.STANDARD);
        return;
      case "香落ち":
        position.resetBySFEN(InitialPositionSFEN.HANDICAP_LANCE);
        return;
      case "右香落ち":
        position.resetBySFEN(InitialPositionSFEN.HANDICAP_RIGHT_LANCE);
        return;
      case "角落ち":
        position.resetBySFEN(InitialPositionSFEN.HANDICAP_BISHOP);
        return;
      case "飛車落ち":
        position.resetBySFEN(InitialPositionSFEN.HANDICAP_ROOK);
        return;
      case "飛香落ち":
        position.resetBySFEN(InitialPositionSFEN.HANDICAP_ROOK_LANCE);
        return;
      case "二枚落ち":
        position.resetBySFEN(InitialPositionSFEN.HANDICAP_2PIECES);
        return;
      case "四枚落ち":
        position.resetBySFEN(InitialPositionSFEN.HANDICAP_4PIECES);
        return;
      case "六枚落ち":
        position.resetBySFEN(InitialPositionSFEN.HANDICAP_6PIECES);
        return;
      case "八枚落ち":
        position.resetBySFEN(InitialPositionSFEN.HANDICAP_8PIECES);
        return;
      case "十枚落ち":
        position.resetBySFEN(InitialPositionSFEN.HANDICAP_10PIECES);
        return;
      case "その他":
        position.resetBySFEN(InitialPositionSFEN.EMPTY);
        return;
    }
  }
  var stringToSpecialMoveType = {
    中断: SpecialMoveType.INTERRUPT,
    投了: SpecialMoveType.RESIGN,
    持将棋: SpecialMoveType.IMPASS,
    千日手: SpecialMoveType.REPETITION_DRAW,
    詰み: SpecialMoveType.MATE,
    詰: SpecialMoveType.MATE,
    不詰: SpecialMoveType.NO_MATE,
    切れ負け: SpecialMoveType.TIMEOUT,
    反則勝ち: SpecialMoveType.FOUL_WIN,
    反則負け: SpecialMoveType.FOUL_LOSE,
    入玉勝ち: SpecialMoveType.ENTERING_OF_KING,
    不戦勝: SpecialMoveType.WIN_BY_DEFAULT,
    不戦敗: SpecialMoveType.LOSE_BY_DEFAULT
  };
  var moveRegExp2 = /^ *([0-9]+) +[▲△▼▽]?([１２３４５６７８９][一二三四五六七八九]|同\u3000*)(王|玉|飛|龍|竜|角|馬|金|銀|成銀|全|桂|成桂|圭|香|成香|杏|歩|と)\u3000*(成?)(打|\([1-9][1-9]\)) *([^ ].*|$)/;
  var timeRegExp = /\( *([0-9]+):([0-9]+)\/[0-9: ]*\)/;
  var specialMoveRegExp = /^ *([0-9]+) +([^ \u3000]+) *([^ ].*|$)/;
  var branchRegExp = /^ *([0-9]+)/;
  function readBoard(board, data) {
    if (data.length < 21) {
      return new InvalidBoardError(data);
    }
    const rankStr = data[20];
    const rank = stringToNumber(rankStr);
    if (!rank) {
      return new InvalidBoardError(data);
    }
    for (let x = 0; x < 9; x += 1) {
      const file = 9 - x;
      const square = new Square(file, rank);
      const index = x * 2 + 1;
      const pieceStr = data[index + 1];
      const pieceType = stringToPieceType(pieceStr);
      if (!pieceType) {
        board.remove(square);
        continue;
      }
      const color = data[index] !== "v" ? Color.BLACK : Color.WHITE;
      board.set(square, new Piece(color, pieceType));
    }
  }
  function readHand(hand, data) {
    const sections = data.split(/[ 　]/);
    for (const section of sections) {
      if (!section || section === "なし") {
        continue;
      }
      const pieceStr = section[0];
      const numberStr = section.substring(1);
      const pieceType = stringToPieceType(pieceStr);
      const n = stringToNumber(numberStr) || 1;
      if (!pieceType) {
        return new InvalidHandPieceError(section);
      }
      hand.add(pieceType, n);
    }
    return;
  }
  function readMoveTime(record, data) {
    const timeResult = timeRegExp.exec(data);
    if (timeResult) {
      const minutes = timeResult[1];
      const seconds = timeResult[2];
      const s = Number.parseInt(minutes) * 60 + Number.parseInt(seconds);
      record.current.setElapsedMs(s * 1e3);
    }
  }
  function readMove(record, data) {
    const result = readRegularMove(record, data);
    if (result instanceof Error) {
      return result;
    } else if (result) {
      return;
    }
    if (readSpecialMove(record, data)) {
      return;
    }
    return new InvalidMoveError(data);
  }
  function readRegularMove(record, data) {
    const result = moveRegExp2.exec(data);
    if (!result) {
      return false;
    }
    const num = Number(result[1]);
    const toStr = result[2];
    const pieceTypeStr = result[3];
    const promStr = result[4];
    const fromStr = result[5];
    const time = result[6];
    if (num === 0) {
      return new InvalidMoveNumberError(data);
    }
    record.goto(num - 1);
    let to;
    let from;
    if (toStr.startsWith("同")) {
      if (!(record.current.move instanceof Move)) {
        return new InvalidDestinationError(data);
      }
      to = record.current.move.to;
    } else {
      const file = stringToNumber(toStr[0]);
      const rank = stringToNumber(toStr[1]);
      to = new Square(file, rank);
    }
    if (fromStr === "打") {
      from = stringToPieceType(pieceTypeStr);
    } else {
      const file = stringToNumber(fromStr[1]);
      const rank = stringToNumber(fromStr[2]);
      from = new Square(file, rank);
    }
    let move = record.position.createMove(from, to);
    if (!move) {
      return new InvalidMoveError(data);
    }
    if (promStr === "成") {
      move = move.withPromote();
    }
    record.append(move, {
      ignoreValidation: true
    });
    readMoveTime(record, time);
    return true;
  }
  function readSpecialMove(record, data) {
    const result = specialMoveRegExp.exec(data);
    if (!result) {
      return false;
    }
    const num = Number(result[1]);
    const type = stringToSpecialMoveType[result[2]];
    const time = result[3];
    record.goto(num - 1);
    let move;
    if (type) {
      move = specialMove(type);
    } else {
      move = anySpecialMove(result[2]);
    }
    record.append(move, {
      ignoreValidation: true
    });
    readMoveTime(record, time);
    return true;
  }
  function readMove2(record, data) {
    const lastMove = record.current.move instanceof Move ? record.current.move : void 0;
    const [moves, e] = parseMoves(record.position, data, lastMove);
    if (e) {
      return e;
    }
    for (const move of moves) {
      record.append(move, { ignoreValidation: true });
    }
  }
  function readBranch(record, data) {
    const result = branchRegExp.exec(data);
    if (!result) {
      return new InvalidMoveNumberError(data);
    }
    const num = Number(result[1]);
    if (num === 0 || num > record.current.ply + 1) {
      return new InvalidMoveNumberError(data);
    }
    record.goto(num - 1);
  }
  function readEndOfGame(record, data) {
    const clean = data.replaceAll(/[\s\u3000]/g, "");
    if (clean.startsWith("時間切れ")) {
      record.append(specialMove(SpecialMoveType.TIMEOUT));
    } else if (clean.endsWith("反則勝ち")) {
      record.append(specialMove(SpecialMoveType.FOUL_WIN));
    } else if (clean.endsWith("反則負け")) {
      record.append(specialMove(SpecialMoveType.FOUL_LOSE));
    } else if (clean.endsWith("入玉勝ち")) {
      record.append(specialMove(SpecialMoveType.ENTERING_OF_KING));
    } else if (clean.endsWith("勝ち")) {
      record.append(specialMove(SpecialMoveType.RESIGN));
    } else {
      const type = stringToSpecialMoveType[clean];
      if (type) {
        record.append(specialMove(type));
      } else {
        record.append(anySpecialMove(clean));
      }
    }
  }
  function importKIF(data) {
    return importKakinoki(data, KakinokiFormatType.KIF);
  }
  function importKI2(data) {
    return importKakinoki(data, KakinokiFormatType.KI2);
  }
  function importKakinoki(data, formatType) {
    const metadata = new RecordMetadata();
    const record = new Record();
    const lines = data.split(/\r?\n/);
    const position = new Position();
    let preMoveComment = "";
    let preMoveBookmark = "";
    let isMoveSection = false;
    const startMoveSectionIfNot = () => {
      if (isMoveSection) {
        return;
      }
      record.clear(position);
      record.first.comment = preMoveComment;
      record.first.bookmark = preMoveBookmark;
      isMoveSection = true;
    };
    for (const line of lines) {
      if (line === "") {
        continue;
      }
      const parsed = parseLine(line);
      if (isMoveSection && parsed.isPosition) {
        return new InvalidLineError(line);
      }
      let e;
      switch (parsed.type) {
        case LineType.METADATA: {
          const standardKey = metadataKeyMap[parsed.metadataKey];
          if (standardKey) {
            metadata.setStandardMetadata(standardKey, parsed.data);
          } else {
            metadata.setCustomMetadata(parsed.metadataKey, parsed.data);
          }
          break;
        }
        case LineType.HANDICAP:
          readHandicap(position, parsed.data);
          break;
        case LineType.BLACK_HAND:
          e = readHand(position.blackHand, parsed.data);
          break;
        case LineType.WHITE_HAND:
          e = readHand(position.whiteHand, parsed.data);
          break;
        case LineType.BOARD:
          e = readBoard(position.board, parsed.data);
          break;
        case LineType.BLACK_TURN:
          position.setColor(Color.BLACK);
          break;
        case LineType.WHITE_TURN:
          position.setColor(Color.WHITE);
          break;
        case LineType.MOVE:
          if (formatType !== KakinokiFormatType.KIF) {
            return new InvalidLineError(line);
          }
          startMoveSectionIfNot();
          e = readMove(record, parsed.data);
          break;
        case LineType.MOVE2:
          if (formatType !== KakinokiFormatType.KI2) {
            return new InvalidLineError(line);
          }
          startMoveSectionIfNot();
          e = readMove2(record, parsed.data);
          break;
        case LineType.BRANCH:
          if (isMoveSection && formatType === KakinokiFormatType.KI2) {
            e = readBranch(record, parsed.data);
          }
          break;
        case LineType.COMMENT:
          if (isMoveSection) {
            record.current.comment = appendLine(record.current.comment, parsed.data);
          } else {
            preMoveComment = appendLine(preMoveComment, parsed.data);
          }
          break;
        case LineType.BOOKMARK:
          if (isMoveSection) {
            record.current.bookmark = parsed.data;
          } else {
            preMoveBookmark = parsed.data;
          }
          break;
        case LineType.END_OF_GAME:
          if (formatType === KakinokiFormatType.KI2) {
            startMoveSectionIfNot();
            readEndOfGame(record, parsed.data);
          }
          break;
        case LineType.PROGRAM_COMMENT:
          break;
        case LineType.UNKNOWN:
          break;
      }
      if (e) {
        return e;
      }
    }
    startMoveSectionIfNot();
    record.goto(0);
    record.resetAllBranchSelection();
    record.metadata = metadata;
    return record;
  }
  var specialMoveToString = {
    [SpecialMoveType.START]: "",
    [SpecialMoveType.RESIGN]: "投了",
    [SpecialMoveType.INTERRUPT]: "中断",
    [SpecialMoveType.MAX_MOVES]: "持将棋",
    [SpecialMoveType.IMPASS]: "持将棋",
    [SpecialMoveType.DRAW]: "持将棋",
    [SpecialMoveType.REPETITION_DRAW]: "千日手",
    [SpecialMoveType.MATE]: "詰み",
    [SpecialMoveType.NO_MATE]: "不詰",
    [SpecialMoveType.TIMEOUT]: "切れ負け",
    [SpecialMoveType.FOUL_WIN]: "反則勝ち",
    [SpecialMoveType.FOUL_LOSE]: "反則負け",
    [SpecialMoveType.ENTERING_OF_KING]: "入玉勝ち",
    [SpecialMoveType.WIN_BY_DEFAULT]: "不戦勝",
    [SpecialMoveType.LOSE_BY_DEFAULT]: "不戦敗",
    [SpecialMoveType.TRY]: "トライ"
  };
  function formatMetadata(metadata, options) {
    let ret = "";
    const returnCode = options?.returnCode || "\n";
    for (const key of metadata.standardMetadataKeys) {
      ret += metadataNameMap[key] + "：" + metadata.getStandardMetadata(key) + returnCode;
    }
    for (const key of metadata.customMetadataKeys) {
      ret += key + "：" + metadata.getCustomMetadata(key) + returnCode;
    }
    return ret;
  }
  function formatPosition(position, options) {
    const returnCode = options?.returnCode || "\n";
    switch (position.sfen) {
      case InitialPositionSFEN.STANDARD:
        return "手合割：平手" + returnCode;
      case InitialPositionSFEN.HANDICAP_LANCE:
        return "手合割：香落ち" + returnCode;
      case InitialPositionSFEN.HANDICAP_RIGHT_LANCE:
        return "手合割：右香落ち" + returnCode;
      case InitialPositionSFEN.HANDICAP_BISHOP:
        return "手合割：角落ち" + returnCode;
      case InitialPositionSFEN.HANDICAP_ROOK:
        return "手合割：飛車落ち" + returnCode;
      case InitialPositionSFEN.HANDICAP_ROOK_LANCE:
        return "手合割：飛香落ち" + returnCode;
      case InitialPositionSFEN.HANDICAP_2PIECES:
        return "手合割：二枚落ち" + returnCode;
      case InitialPositionSFEN.HANDICAP_4PIECES:
        return "手合割：四枚落ち" + returnCode;
      case InitialPositionSFEN.HANDICAP_6PIECES:
        return "手合割：六枚落ち" + returnCode;
      case InitialPositionSFEN.HANDICAP_8PIECES:
        return "手合割：八枚落ち" + returnCode;
      case InitialPositionSFEN.HANDICAP_10PIECES:
        return "手合割：十枚落ち" + returnCode;
    }
    return formatBOD(position, options);
  }
  function formatBOD(position, options) {
    const returnCode = options?.returnCode || "\n";
    let ret = "";
    ret += "後手の持駒：" + formatHand(position.whiteHand) + returnCode;
    ret += "  ９ ８ ７ ６ ５ ４ ３ ２ １" + returnCode;
    ret += "+---------------------------+" + returnCode;
    for (let y = 0; y < 9; y++) {
      ret += "|";
      for (let x = 0; x < 9; x++) {
        const square = Square.newByXY(x, y);
        const piece = position.board.at(square);
        if (!piece) {
          ret += " ・";
        } else if (piece.color === Color.BLACK) {
          ret += " " + pieceTypeToStringForBoard(piece.type);
        } else {
          ret += "v" + pieceTypeToStringForBoard(piece.type);
        }
      }
      ret += "|" + rankToKanji(y + 1) + returnCode;
    }
    ret += "+---------------------------+" + returnCode;
    ret += "先手の持駒：" + formatHand(position.blackHand) + returnCode;
    if (position.color === Color.BLACK) {
      ret += "先手番" + returnCode;
    } else {
      ret += "後手番" + returnCode;
    }
    return ret;
  }
  function formatKIFMove(move, options) {
    let ret = "";
    if (options?.prev && move.to.equals(options.prev.to)) {
      ret += "同　";
    } else {
      ret += fileToMultiByteChar(move.to.file);
      ret += rankToKanji(move.to.rank);
    }
    ret += pieceTypeToStringForMove(move.pieceType);
    if (move.promote) {
      ret += "成";
    }
    if (move.from instanceof Square) {
      ret += "(" + move.from.file + move.from.rank + ")";
      ret += ret.length === 7 && options?.padding ? "  " : "";
    } else {
      ret += "打";
      ret += options?.padding ? "    " : "";
    }
    return ret;
  }
  function formatHand(hand) {
    let ret = "";
    hand.forEach((pieceType, n) => {
      if (n >= 1) {
        ret += pieceTypeToStringForBoard(pieceType);
        if (n >= 2) {
          ret += numberToKanji(n);
        }
        ret += "　";
      }
    });
    if (ret === "") {
      ret = "なし";
    }
    return ret;
  }
  function exportKIF(record, options) {
    let ret = "";
    const returnCode = options?.returnCode || "\n";
    if (options?.comment) {
      for (const line of options.comment.split("\n")) {
        ret += "#" + line + returnCode;
      }
    }
    ret += formatMetadata(record.metadata, options);
    ret += formatPosition(record.initialPosition, options);
    ret += "手数----指手---------消費時間--" + returnCode;
    record.forEach((node) => {
      if (node.ply !== 0) {
        if (!node.isFirstBranch) {
          ret += returnCode;
          ret += "変化：" + node.ply + "手" + returnCode;
        }
        ret += String(node.ply).padStart(4, " ") + " ";
        if (node.move instanceof Move) {
          const prev = node.prev?.move instanceof Move ? node.prev.move : void 0;
          ret += formatKIFMove(node.move, { prev, padding: true });
        } else if (isKnownSpecialMove(node.move)) {
          const s = specialMoveToString[node.move.type];
          ret += s + " ".repeat(Math.max(12 - s.length * 2, 0));
        } else {
          ret += node.move.name + " ".repeat(Math.max(12 - node.move.name.length * 2, 0));
        }
        const elapsed = millisecondsToMSS(node.elapsedMs);
        const totalElapsed = millisecondsToHHMMSS(node.totalElapsedMs);
        ret += ` (${elapsed}/${totalElapsed})`;
        if (node.branch) {
          ret += "+";
        }
        ret += returnCode;
      }
      if (node.comment.length !== 0) {
        const comment = node.comment.endsWith("\n") ? node.comment.slice(0, -1) : node.comment;
        ret += "*" + comment.replaceAll("\n", returnCode + "*") + returnCode;
      }
      if (node.bookmark.length !== 0) {
        ret += "&" + node.bookmark + returnCode;
      }
    });
    return ret;
  }
  function exportKI2(record, options) {
    let ret = "";
    let moveCountInLine = 0;
    let lastMoveLength = 0;
    const returnCode = options?.returnCode ? options.returnCode : "\n";
    ret += formatMetadata(record.metadata, options);
    ret += formatPosition(record.initialPosition, options);
    record.forEach((node) => {
      if (node.prev) {
        if (!node.isFirstBranch) {
          if (!ret.endsWith(returnCode)) {
            ret += returnCode;
          }
          ret += returnCode;
          ret += "変化：" + node.ply + "手" + returnCode;
        }
        if (node.move instanceof Move) {
          const pos = Position.newBySFEN(node.prev.sfen);
          if (!pos) {
            throw new Error("Invalid SFEN");
          }
          const str = formatMove(pos, node.move, {
            lastMove: node.prev?.move instanceof Move ? node.prev.move : void 0,
            compatible: true
          });
          if (ret.endsWith(returnCode)) {
            moveCountInLine = 0;
          } else {
            ret += " ".repeat(Math.max(12 - lastMoveLength * 2, 0));
          }
          ret += str;
          lastMoveLength = str.length;
          moveCountInLine++;
          if (moveCountInLine >= 6) {
            ret += returnCode;
          }
        } else {
          if (!ret.endsWith(returnCode)) {
            ret += returnCode;
          }
          ret += `まで${node.ply - 1}手で`;
          if (isKnownSpecialMove(node.move)) {
            const [next, last] = node.nextColor === Color.BLACK ? ["先手", "後手"] : ["後手", "先手"];
            switch (node.move.type) {
              case SpecialMoveType.RESIGN:
                ret += `${last}の勝ち`;
                break;
              case SpecialMoveType.TIMEOUT:
                ret += `時間切れにより${last}の勝ち`;
                break;
              case SpecialMoveType.ENTERING_OF_KING:
                ret += `${next}の入玉勝ち`;
                break;
              case SpecialMoveType.FOUL_WIN:
                ret += `${next}の反則勝ち`;
                break;
              case SpecialMoveType.FOUL_LOSE:
                ret += `${next}の反則負け`;
                break;
              default:
                ret += specialMoveToString[node.move.type];
                break;
            }
          } else {
            ret += node.move.name;
          }
          ret += returnCode;
        }
      }
      if (node.comment.length !== 0) {
        if (!ret.endsWith(returnCode)) {
          ret += returnCode;
        }
        const comment = node.comment.endsWith("\n") ? node.comment.slice(0, -1) : node.comment;
        ret += "*" + comment.replaceAll("\n", returnCode + "*") + returnCode;
      }
      if (node.bookmark.length !== 0) {
        if (!ret.endsWith(returnCode)) {
          ret += returnCode;
        }
        ret += "&" + node.bookmark + returnCode;
      }
    });
    return ret;
  }
  function exportBOD(record, options) {
    let ret = "";
    const returnCode = options?.returnCode || "\n";
    ret += formatBOD(record.position, options);
    const ply = record.current.ply;
    const lastMove = record.current.move instanceof Move ? record.current.move : void 0;
    const lastMoveStr = lastMove ? formatKIFMove(lastMove) : "";
    ret += `手数＝${ply}  ${lastMoveStr}  まで` + returnCode;
    return ret;
  }

  // ../dl/ahoshogi/package/node_modules/tsshogi/dist/esm/csa.mjs
  var LineType2;
  (function(LineType3) {
    LineType3[LineType3["VERSION"] = 0] = "VERSION";
    LineType3[LineType3["EXTENDED_COMMENT"] = 1] = "EXTENDED_COMMENT";
    LineType3[LineType3["COMMENT"] = 2] = "COMMENT";
    LineType3[LineType3["BLACK_NAME"] = 3] = "BLACK_NAME";
    LineType3[LineType3["WHITE_NAME"] = 4] = "WHITE_NAME";
    LineType3[LineType3["METADATA"] = 5] = "METADATA";
    LineType3[LineType3["POSITION"] = 6] = "POSITION";
    LineType3[LineType3["RANK"] = 7] = "RANK";
    LineType3[LineType3["PIECES"] = 8] = "PIECES";
    LineType3[LineType3["FIRST_TURN"] = 9] = "FIRST_TURN";
    LineType3[LineType3["MOVE"] = 10] = "MOVE";
    LineType3[LineType3["SPECIAL_MOVE"] = 11] = "SPECIAL_MOVE";
    LineType3[LineType3["ELAPSED"] = 12] = "ELAPSED";
  })(LineType2 || (LineType2 = {}));
  var SectionType;
  (function(SectionType2) {
    SectionType2[SectionType2["HEADER"] = 0] = "HEADER";
    SectionType2[SectionType2["MOVE"] = 1] = "MOVE";
    SectionType2[SectionType2["NEUTRAL"] = 2] = "NEUTRAL";
  })(SectionType || (SectionType = {}));
  var linePatterns2 = [
    {
      pattern: /^V/,
      type: LineType2.VERSION,
      sectionType: SectionType.HEADER
    },
    {
      pattern: /^'\*(.+)$/,
      type: LineType2.EXTENDED_COMMENT,
      sectionType: SectionType.NEUTRAL
    },
    {
      pattern: /^'(.+)$/,
      type: LineType2.COMMENT,
      sectionType: SectionType.NEUTRAL
    },
    {
      pattern: /^N\+(.+)$/,
      type: LineType2.BLACK_NAME,
      sectionType: SectionType.HEADER
    },
    {
      pattern: /^N-(.+)$/,
      type: LineType2.WHITE_NAME,
      sectionType: SectionType.HEADER
    },
    {
      pattern: /^\$([^:]+):(.+)$/,
      type: LineType2.METADATA,
      sectionType: SectionType.HEADER
    },
    {
      pattern: /^PI([1-9]{2}[A-Z]{2})*$/,
      type: LineType2.POSITION,
      sectionType: SectionType.HEADER
    },
    {
      pattern: /^P[1-9]( \* ?|[-+][A-Z][A-Z]){9}$/,
      type: LineType2.RANK,
      sectionType: SectionType.HEADER
    },
    {
      pattern: /^P[-+]([0-9]{2}[A-Z]{2})*/,
      type: LineType2.PIECES,
      sectionType: SectionType.HEADER
    },
    {
      pattern: /^[-+]$/,
      type: LineType2.FIRST_TURN,
      sectionType: SectionType.HEADER
    },
    {
      pattern: /^[-+][0-9]{4}[A-Z]{2}/,
      type: LineType2.MOVE,
      sectionType: SectionType.MOVE
    },
    {
      pattern: /^%[-+A-Z_]+/,
      type: LineType2.SPECIAL_MOVE,
      sectionType: SectionType.MOVE
    },
    {
      pattern: /^T([0-9]+(?:\.[0-9]*)?)/,
      type: LineType2.ELAPSED,
      sectionType: SectionType.MOVE
    }
  ];
  function parseLine2(line) {
    const results = [];
    const lines = /^['N$]/.test(line) ? [line] : line.split(",");
    for (const line2 of lines) {
      for (let i = 0; i < linePatterns2.length; i++) {
        const matched = linePatterns2[i].pattern.exec(line2);
        if (matched) {
          results.push({
            type: linePatterns2[i].type,
            line: line2,
            args: matched.slice(1),
            sectionType: linePatterns2[i].sectionType
          });
          break;
        }
      }
    }
    return results;
  }
  var csaNameToRecordMetadataKey = {
    EVENT: RecordMetadataKey.TITLE,
    SITE: RecordMetadataKey.PLACE,
    START_TIME: RecordMetadataKey.START_DATETIME,
    END_TIME: RecordMetadataKey.END_DATETIME,
    TIME_LIMIT: RecordMetadataKey.TIME_LIMIT,
    TIME: RecordMetadataKey.TIME_LIMIT,
    "TIME+": RecordMetadataKey.BLACK_TIME_LIMIT,
    "TIME-": RecordMetadataKey.WHITE_TIME_LIMIT,
    OPENING: RecordMetadataKey.STRATEGY,
    MAX_MOVES: RecordMetadataKey.MAX_MOVES,
    JISHOGI: RecordMetadataKey.JISHOGI,
    NOTE: RecordMetadataKey.NOTE
  };
  var csaNameToPieceType = {
    FU: PieceType.PAWN,
    KY: PieceType.LANCE,
    KE: PieceType.KNIGHT,
    GI: PieceType.SILVER,
    KI: PieceType.GOLD,
    KA: PieceType.BISHOP,
    HI: PieceType.ROOK,
    OU: PieceType.KING,
    TO: PieceType.PROM_PAWN,
    NY: PieceType.PROM_LANCE,
    NK: PieceType.PROM_KNIGHT,
    NG: PieceType.PROM_SILVER,
    UM: PieceType.HORSE,
    RY: PieceType.DRAGON
  };
  function parsePosition(line, position) {
    position.resetBySFEN(InitialPositionSFEN.STANDARD);
    for (let i = 2; i + 4 <= line.length; i += 4) {
      const file = Number(line[i]);
      const rank = Number(line[i + 1]);
      position.board.remove(new Square(file, rank));
    }
  }
  function parseRank(line, position) {
    const rank = Number(line[1]);
    let begin = 2;
    for (let x = 0; x < 9; x += 1) {
      const file = 9 - x;
      const section = line.slice(begin, begin + 3);
      begin += 3;
      if (line[begin] === "*") {
        begin -= 1;
      }
      if (section[0] === " ") {
        continue;
      }
      const color = section[0] === "+" ? Color.BLACK : Color.WHITE;
      const pieceType = csaNameToPieceType[section.slice(1)];
      if (!pieceType) {
        return new InvalidPieceNameError(section);
      }
      position.board.set(new Square(file, rank), new Piece(color, pieceType));
    }
  }
  function parsePieces(line, position) {
    const color = line[1] === "+" ? Color.BLACK : Color.WHITE;
    for (let begin = 2; begin + 4 <= line.length; begin += 4) {
      const section = line.slice(begin, begin + 4);
      if (section === "00AL") {
        const counts = countNotExistingPieces(position);
        if (color === Color.BLACK) {
          position.blackHand.forEach((pieceType2) => {
            position.blackHand.add(pieceType2, counts[pieceType2]);
          });
        } else {
          position.whiteHand.forEach((pieceType2) => {
            position.whiteHand.add(pieceType2, counts[pieceType2]);
          });
        }
        return;
      }
      const file = Number(section[0]);
      const rank = Number(section[1]);
      const pieceType = csaNameToPieceType[section.slice(2)];
      if (!pieceType) {
        return new InvalidPieceNameError(section);
      }
      if (file !== 0 && rank !== 0) {
        position.board.set(new Square(file, rank), new Piece(color, pieceType));
      } else if (color === Color.BLACK) {
        position.blackHand.add(pieceType, 1);
      } else {
        position.whiteHand.add(pieceType, 1);
      }
    }
  }
  function parseMove(line, position) {
    const color = line[0] === "+" ? Color.BLACK : Color.WHITE;
    if (color != position.color) {
      return new InvalidTurnError(line);
    }
    const fromFile = Number(line[1]);
    const fromRank = Number(line[2]);
    const toFile = Number(line[3]);
    const toRank = Number(line[4]);
    const pieceType = csaNameToPieceType[line.slice(5, 7)];
    if (!pieceType) {
      return new InvalidPieceNameError(line);
    }
    const from = fromFile === 0 && fromRank === 0 ? pieceType : new Square(fromFile, fromRank);
    const to = new Square(toFile, toRank);
    let move = position.createMove(from, to);
    if (!move) {
      return new InvalidMoveError(line);
    }
    if (from instanceof Square) {
      const basePiece = position.board.at(from);
      if (!basePiece) {
        return new PieceNotExistsError(line);
      }
      if (basePiece.type !== pieceType) {
        if (basePiece.promoted().type === pieceType) {
          move = move.withPromote();
        } else {
          return new PieceNotExistsError(line);
        }
      }
    }
    return move;
  }
  function getSpecialMoveByName(name, color) {
    switch (name) {
      case "CHUDAN":
        return specialMove(SpecialMoveType.INTERRUPT);
      case "TORYO":
        return specialMove(SpecialMoveType.RESIGN);
      case "MAX_MOVES":
        return specialMove(SpecialMoveType.MAX_MOVES);
      case "JISHOGI":
        return specialMove(SpecialMoveType.IMPASS);
      case "HIKIWAKE":
        return specialMove(SpecialMoveType.DRAW);
      case "SENNICHITE":
        return specialMove(SpecialMoveType.REPETITION_DRAW);
      case "TSUMI":
        return specialMove(SpecialMoveType.MATE);
      case "FUZUMI":
        return specialMove(SpecialMoveType.NO_MATE);
      case "TIME_UP":
        return specialMove(SpecialMoveType.TIMEOUT);
      case "ILLEGAL_MOVE":
        return specialMove(SpecialMoveType.FOUL_LOSE);
      case "+ILLEGAL_ACTION":
        return specialMove(color == Color.BLACK ? SpecialMoveType.FOUL_LOSE : SpecialMoveType.FOUL_WIN);
      case "-ILLEGAL_ACTION":
        return specialMove(color == Color.WHITE ? SpecialMoveType.FOUL_LOSE : SpecialMoveType.FOUL_WIN);
      case "KACHI":
        return specialMove(SpecialMoveType.ENTERING_OF_KING);
    }
    return anySpecialMove(name);
  }
  function parseCSAMove(position, line) {
    return parseMove(line, position);
  }
  function importCSA(data) {
    const metadata = new RecordMetadata();
    const record = new Record();
    const position = new Position();
    position.resetBySFEN(InitialPositionSFEN.EMPTY);
    let preMoveComment = "";
    let inMoveSection = false;
    const lines = data.replace(/\r?\n\/(\r?\n[\s\S]*)?$/, "").split(/\r?\n/);
    for (const line of lines) {
      for (const parsed of parseLine2(line)) {
        if (parsed.sectionType === SectionType.MOVE && !inMoveSection) {
          return new InvalidLineError(parsed.line);
        }
        if (parsed.sectionType === SectionType.HEADER && inMoveSection) {
          continue;
        }
        switch (parsed.type) {
          case LineType2.VERSION:
            break;
          case LineType2.EXTENDED_COMMENT:
            if (inMoveSection) {
              record.current.comment = appendLine(record.current.comment, parsed.args[0]);
            } else {
              preMoveComment = appendLine(preMoveComment, parsed.args[0]);
            }
            break;
          case LineType2.COMMENT:
            break;
          case LineType2.BLACK_NAME:
            metadata.setStandardMetadata(RecordMetadataKey.BLACK_NAME, parsed.args[0]);
            break;
          case LineType2.WHITE_NAME:
            metadata.setStandardMetadata(RecordMetadataKey.WHITE_NAME, parsed.args[0]);
            break;
          case LineType2.METADATA: {
            const key = csaNameToRecordMetadataKey[parsed.args[0]];
            if (key) {
              metadata.setStandardMetadata(key, parsed.args[1]);
            } else {
              metadata.setCustomMetadata(parsed.args[0], parsed.args[1]);
            }
            break;
          }
          case LineType2.POSITION:
            parsePosition(parsed.line, position);
            break;
          case LineType2.RANK: {
            const error = parseRank(parsed.line, position);
            if (error) {
              return error;
            }
            break;
          }
          case LineType2.PIECES: {
            const error = parsePieces(parsed.line, position);
            if (error) {
              return error;
            }
            break;
          }
          case LineType2.FIRST_TURN:
            if (parsed.line[0] === "+") {
              position.setColor(Color.BLACK);
            } else {
              position.setColor(Color.WHITE);
            }
            record.clear(position);
            record.first.comment = preMoveComment;
            inMoveSection = true;
            break;
          case LineType2.MOVE: {
            const moveOrError = parseMove(parsed.line, record.position);
            if (moveOrError instanceof Error) {
              return moveOrError;
            }
            record.append(moveOrError, { ignoreValidation: true });
            break;
          }
          case LineType2.SPECIAL_MOVE: {
            const specialMove2 = getSpecialMoveByName(parsed.line.slice(1), record.position.color);
            record.append(specialMove2, { ignoreValidation: true });
            break;
          }
          case LineType2.ELAPSED:
            record.current.setElapsedMs(Number(parsed.args[0]) * 1e3);
            break;
        }
      }
    }
    if (!inMoveSection) {
      record.clear(position);
      record.first.comment = preMoveComment;
    }
    record.goto(0);
    record.resetAllBranchSelection();
    record.metadata = metadata;
    return record;
  }
  var timeRegExpV2 = /^[0-9]+:[0-9]{2}\+[0-9]+$/;
  var timeRegExpV3 = /^[0-9.]+\+[0-9.]+\+[0-9.]+$/;
  function formatMetadata2(metadata, options) {
    let ret = "";
    const returnCode = options?.returnCode || "\n";
    const blackName = getBlackPlayerName(metadata);
    if (blackName) {
      ret += "N+" + blackName + returnCode;
    }
    const whiteName = getWhitePlayerName(metadata);
    if (whiteName) {
      ret += "N-" + whiteName + returnCode;
    }
    const event = metadata.getStandardMetadata(RecordMetadataKey.TOURNAMENT) || metadata.getStandardMetadata(RecordMetadataKey.TITLE) || metadata.getStandardMetadata(RecordMetadataKey.OPUS_NAME) || metadata.getStandardMetadata(RecordMetadataKey.PUBLISHED_BY);
    if (event) {
      ret += "$EVENT:" + event + returnCode;
    }
    const site = metadata.getStandardMetadata(RecordMetadataKey.PLACE);
    if (site) {
      ret += "$SITE:" + site + returnCode;
    }
    const startTime = metadata.getStandardMetadata(RecordMetadataKey.START_DATETIME) || metadata.getStandardMetadata(RecordMetadataKey.DATE);
    if (startTime) {
      ret += "$START_TIME:" + startTime.slice(10) + returnCode;
    }
    const endTime = metadata.getStandardMetadata(RecordMetadataKey.DATE);
    if (endTime) {
      ret += "$END_TIME:" + endTime.slice(10) + returnCode;
    }
    const opening = metadata.getStandardMetadata(RecordMetadataKey.STRATEGY);
    if (opening) {
      ret += "$OPENING:" + opening + returnCode;
    }
    const timeLimit = metadata.getStandardMetadata(RecordMetadataKey.TIME_LIMIT);
    if (timeLimit && timeRegExpV2.test(timeLimit)) {
      ret += "$TIME_LIMIT:" + timeLimit + returnCode;
    } else if (timeLimit && timeRegExpV3.test(timeLimit)) {
      ret += "$TIME:" + timeLimit + returnCode;
    }
    const blackTimeLimit = metadata.getStandardMetadata(RecordMetadataKey.BLACK_TIME_LIMIT);
    if (blackTimeLimit && timeRegExpV3.test(blackTimeLimit)) {
      ret += "$TIME+:" + blackTimeLimit + returnCode;
    }
    const whiteTimeLimit = metadata.getStandardMetadata(RecordMetadataKey.WHITE_TIME_LIMIT);
    if (whiteTimeLimit && timeRegExpV3.test(whiteTimeLimit)) {
      ret += "$TIME-:" + whiteTimeLimit + returnCode;
    }
    const maxMoves = metadata.getStandardMetadata(RecordMetadataKey.MAX_MOVES);
    if (maxMoves) {
      ret += "$MAX_MOVES:" + maxMoves + returnCode;
    }
    const jishogi = metadata.getStandardMetadata(RecordMetadataKey.JISHOGI);
    if (jishogi) {
      ret += "$JISHOGI:" + jishogi + returnCode;
    }
    const note = metadata.getStandardMetadata(RecordMetadataKey.NOTE);
    if (note) {
      ret += "$NOTE:" + note + returnCode;
    }
    return ret;
  }
  var pieceTypeToString = {
    king: "OU",
    rook: "HI",
    dragon: "RY",
    bishop: "KA",
    horse: "UM",
    gold: "KI",
    silver: "GI",
    promSilver: "NG",
    knight: "KE",
    promKnight: "NK",
    lance: "KY",
    promLance: "NY",
    pawn: "FU",
    promPawn: "TO"
  };
  function formatHand2(hand) {
    let ret = "";
    hand.forEach((pieceType, n) => {
      for (let i = 0; i < n; i++) {
        ret += "00" + pieceTypeToString[pieceType];
      }
    });
    return ret;
  }
  var sfenToPCommand = {
    [InitialPositionSFEN.STANDARD]: ["PI", "+"],
    [InitialPositionSFEN.HANDICAP_LANCE]: ["PI11KY", "-"],
    [InitialPositionSFEN.HANDICAP_RIGHT_LANCE]: ["PI91KY", "-"],
    [InitialPositionSFEN.HANDICAP_BISHOP]: ["PI22KA", "-"],
    [InitialPositionSFEN.HANDICAP_ROOK]: ["PI82HI", "-"],
    [InitialPositionSFEN.HANDICAP_ROOK_LANCE]: ["PI82HI11KY", "-"],
    [InitialPositionSFEN.HANDICAP_2PIECES]: ["PI82HI22KA", "-"],
    [InitialPositionSFEN.HANDICAP_4PIECES]: ["PI82HI22KA11KY91KY", "-"],
    [InitialPositionSFEN.HANDICAP_6PIECES]: ["PI82HI22KA21KE81KE11KY91KY", "-"],
    [InitialPositionSFEN.HANDICAP_8PIECES]: ["PI82HI22KA31GI71GI21KE81KE11KY91KY", "-"],
    [InitialPositionSFEN.HANDICAP_10PIECES]: ["PI82HI22KA41KI61KI31GI71GI21KE81KE11KY91KY", "-"]
  };
  function formatPosition2(position, options) {
    const returnCode = options?.returnCode || "\n";
    const p = sfenToPCommand[position.sfen];
    if (p) {
      return p[0] + returnCode + p[1] + returnCode;
    }
    let ret = "";
    for (let rank = 1; rank <= 9; rank += 1) {
      ret += "P" + rank;
      for (let file = 9; file >= 1; file -= 1) {
        const piece = position.board.at(new Square(file, rank));
        if (!piece) {
          ret += " * ";
        } else if (piece.color === Color.BLACK) {
          ret += "+" + pieceTypeToString[piece.type];
        } else {
          ret += "-" + pieceTypeToString[piece.type];
        }
      }
      ret += returnCode;
    }
    ret += "P+" + formatHand2(position.blackHand) + returnCode;
    ret += "P-" + formatHand2(position.whiteHand) + returnCode;
    ret += (position.color === Color.BLACK ? "+" : "-") + returnCode;
    return ret;
  }
  function formatSquare(square) {
    return square instanceof Square ? `${square.file}${square.rank}` : "00";
  }
  function getCSASpecialMoveName(move, color) {
    switch (move.type) {
      case SpecialMoveType.INTERRUPT:
        return "CHUDAN";
      case SpecialMoveType.RESIGN:
        return "TORYO";
      case SpecialMoveType.MAX_MOVES:
        return "MAX_MOVES";
      case SpecialMoveType.IMPASS:
        return "JISHOGI";
      case SpecialMoveType.DRAW:
        return "HIKIWAKE";
      case SpecialMoveType.REPETITION_DRAW:
        return "SENNICHITE";
      case SpecialMoveType.MATE:
        return "TSUMI";
      case SpecialMoveType.NO_MATE:
        return "FUZUMI";
      case SpecialMoveType.TIMEOUT:
        return "TIME_UP";
      case SpecialMoveType.FOUL_LOSE:
        return "ILLEGAL_MOVE";
      case SpecialMoveType.FOUL_WIN:
        return color == Color.BLACK ? "-ILLEGAL_ACTION" : "+ILLEGAL_ACTION";
      case SpecialMoveType.ENTERING_OF_KING:
        return "KACHI";
    }
  }
  function formatCSAMove(move) {
    return (move.color === Color.BLACK ? "+" : "-") + formatSquare(move.from) + formatSquare(move.to) + pieceTypeToString[move.promote ? promotedPieceType(move.pieceType) : move.pieceType];
  }
  function exportCSA(record, options) {
    const returnCode = options?.returnCode || "\n";
    let ret = "";
    if (options?.v3) {
      ret += "'CSA encoding=" + (options.v3.encoding || "UTF-8") + returnCode;
    }
    if (options?.comment) {
      for (const line of options.comment.split("\n")) {
        ret += "'" + line + returnCode;
      }
    }
    ret += (options?.v3 ? "V3.0" : "V2.2") + returnCode;
    ret += formatMetadata2(record.metadata, options);
    ret += formatPosition2(record.initialPosition, options);
    record.moves.forEach((node) => {
      if (node.ply !== 0) {
        let move;
        if (node.move instanceof Move) {
          move = formatCSAMove(node.move);
        } else {
          const name = getCSASpecialMoveName(node.move, node.nextColor);
          if (name) {
            move = "%" + name;
          }
        }
        if (move) {
          ret += move + returnCode;
          if (options?.v3?.milliseconds && node.elapsedMs % 1e3 !== 0) {
            ret += "T" + node.elapsedMs / 1e3 + returnCode;
          } else {
            ret += "T" + Math.floor(node.elapsedMs / 1e3) + returnCode;
          }
        }
      }
      if (node.comment) {
        const comment = node.comment.endsWith("\n") ? node.comment.slice(0, -1) : node.comment;
        comment.split("\n").forEach((line) => {
          ret += "'*" + line + returnCode;
        });
      }
    });
    return ret;
  }

  // ../dl/ahoshogi/package/node_modules/tsshogi/dist/esm/jkf.mjs
  var JKFColor;
  (function(JKFColor2) {
    JKFColor2[JKFColor2["BLACK"] = 0] = "BLACK";
    JKFColor2[JKFColor2["WHITE"] = 1] = "WHITE";
  })(JKFColor || (JKFColor = {}));
  var JKFSpecial;
  (function(JKFSpecial2) {
    JKFSpecial2["TORYO"] = "TORYO";
    JKFSpecial2["CHUDAN"] = "CHUDAN";
    JKFSpecial2["SENNICHITE"] = "SENNICHITE";
    JKFSpecial2["TIME_UP"] = "TIME_UP";
    JKFSpecial2["ILLEGAL_MOVE"] = "ILLEGAL_MOVE";
    JKFSpecial2["BLACK_ILLEGAL_ACTION"] = "+ILLEGAL_ACTION";
    JKFSpecial2["WHITE_ILLEGAL_ACTION"] = "-ILLEGAL_ACTION";
    JKFSpecial2["JISHOGI"] = "JISHOGI";
    JKFSpecial2["KACHI"] = "KACHI";
    JKFSpecial2["HIKIWAKE"] = "HIKIWAKE";
    JKFSpecial2["MAX_MOVES"] = "MAX_MOVES";
    JKFSpecial2["MATTA"] = "MATTA";
    JKFSpecial2["TSUMI"] = "TSUMI";
    JKFSpecial2["FUZUMI"] = "FUZUMI";
    JKFSpecial2["ERROR"] = "ERROR";
  })(JKFSpecial || (JKFSpecial = {}));
  var JKFKind;
  (function(JKFKind2) {
    JKFKind2["FU"] = "FU";
    JKFKind2["KY"] = "KY";
    JKFKind2["KE"] = "KE";
    JKFKind2["GI"] = "GI";
    JKFKind2["KI"] = "KI";
    JKFKind2["KA"] = "KA";
    JKFKind2["HI"] = "HI";
    JKFKind2["OU"] = "OU";
    JKFKind2["TO"] = "TO";
    JKFKind2["NY"] = "NY";
    JKFKind2["NK"] = "NK";
    JKFKind2["NG"] = "NG";
    JKFKind2["UM"] = "UM";
    JKFKind2["RY"] = "RY";
  })(JKFKind || (JKFKind = {}));
  function msToJKFTimeMS(ms) {
    return {
      m: Math.floor(ms / (60 * 1e3)),
      s: Math.floor(ms / 1e3) % 60
    };
  }
  function msToJKFTimeHMS(ms) {
    return {
      h: Math.floor(ms / (60 * 60 * 1e3)),
      m: Math.floor(ms / (60 * 1e3)) % 60,
      s: Math.floor(ms / 1e3) % 60
    };
  }
  function jkfTimeToMs(time) {
    return ((time.h || 0) * 60 * 60 + time.m * 60 + time.s) * 1e3;
  }
  function colorToJKF(color) {
    switch (color) {
      case Color.BLACK:
        return JKFColor.BLACK;
      default:
        return JKFColor.WHITE;
    }
  }
  function jkfToColor(color) {
    switch (color) {
      default:
        return Color.BLACK;
      case JKFColor.WHITE:
        return Color.WHITE;
    }
  }
  function pieceTypeToJKF(type) {
    switch (type) {
      case PieceType.PAWN:
        return JKFKind.FU;
      case PieceType.LANCE:
        return JKFKind.KY;
      case PieceType.KNIGHT:
        return JKFKind.KE;
      case PieceType.SILVER:
        return JKFKind.GI;
      case PieceType.GOLD:
        return JKFKind.KI;
      case PieceType.BISHOP:
        return JKFKind.KA;
      case PieceType.ROOK:
        return JKFKind.HI;
      case PieceType.KING:
        return JKFKind.OU;
      case PieceType.PROM_PAWN:
        return JKFKind.TO;
      case PieceType.PROM_LANCE:
        return JKFKind.NY;
      case PieceType.PROM_KNIGHT:
        return JKFKind.NK;
      case PieceType.PROM_SILVER:
        return JKFKind.NG;
      case PieceType.HORSE:
        return JKFKind.UM;
      case PieceType.DRAGON:
        return JKFKind.RY;
    }
  }
  function jkfToPieceType(kind) {
    switch (kind) {
      case JKFKind.FU:
        return PieceType.PAWN;
      case JKFKind.KY:
        return PieceType.LANCE;
      case JKFKind.KE:
        return PieceType.KNIGHT;
      case JKFKind.GI:
        return PieceType.SILVER;
      case JKFKind.KI:
        return PieceType.GOLD;
      case JKFKind.KA:
        return PieceType.BISHOP;
      case JKFKind.HI:
        return PieceType.ROOK;
      case JKFKind.OU:
        return PieceType.KING;
      case JKFKind.TO:
        return PieceType.PROM_PAWN;
      case JKFKind.NY:
        return PieceType.PROM_LANCE;
      case JKFKind.NK:
        return PieceType.PROM_KNIGHT;
      case JKFKind.NG:
        return PieceType.PROM_SILVER;
      case JKFKind.UM:
        return PieceType.HORSE;
      case JKFKind.RY:
        return PieceType.DRAGON;
    }
  }
  var directionModifierToJKF = {
    左: "L",
    直: "C",
    右: "R",
    上: "U",
    寄: "M",
    引: "D",
    打: "H"
  };
  function importJKFString(data) {
    try {
      return importJKF(JSON.parse(data));
    } catch (e) {
      return new Error("failed to parse JSON: " + e);
    }
  }
  function importJKF(jkf) {
    try {
      const position = new Position();
      if (jkf.initial) {
        switch (jkf.initial.preset) {
          case "HIRATE":
            position.resetBySFEN(InitialPositionSFEN.STANDARD);
            break;
          case "KY":
            position.resetBySFEN(InitialPositionSFEN.HANDICAP_LANCE);
            break;
          case "KY_R":
            position.resetBySFEN(InitialPositionSFEN.HANDICAP_RIGHT_LANCE);
            break;
          case "KA":
            position.resetBySFEN(InitialPositionSFEN.HANDICAP_BISHOP);
            break;
          case "HI":
            position.resetBySFEN(InitialPositionSFEN.HANDICAP_ROOK);
            break;
          case "HIKY":
            position.resetBySFEN(InitialPositionSFEN.HANDICAP_ROOK_LANCE);
            break;
          case "2":
            position.resetBySFEN(InitialPositionSFEN.HANDICAP_2PIECES);
            break;
          case "4":
            position.resetBySFEN(InitialPositionSFEN.HANDICAP_4PIECES);
            break;
          case "6":
            position.resetBySFEN(InitialPositionSFEN.HANDICAP_6PIECES);
            break;
          case "8":
            position.resetBySFEN(InitialPositionSFEN.HANDICAP_8PIECES);
            break;
          case "10":
            position.resetBySFEN(InitialPositionSFEN.HANDICAP_10PIECES);
            break;
          case "OTHER":
            position.resetBySFEN(InitialPositionSFEN.EMPTY);
            if (jkf.initial.data) {
              position.setColor(jkfToColor(jkf.initial.data.color));
              if (Array.isArray(jkf.initial.data.board)) {
                for (let x = 1; x <= 9; x++) {
                  for (let y = 1; y <= 9; y++) {
                    const piece = jkf.initial.data.board[x - 1][y - 1];
                    if (piece?.kind) {
                      const square = new Square(x, y);
                      const color = jkfToColor(piece.color);
                      const pieceType = jkfToPieceType(piece.kind);
                      position.board.set(square, new Piece(color, pieceType));
                    }
                  }
                }
              }
              for (const kind of Object.values(JKFKind)) {
                const b = jkf.initial.data.hands[0][kind] || 0;
                position.blackHand.set(jkfToPieceType(kind), b);
                const w = jkf.initial.data.hands[1][kind] || 0;
                position.whiteHand.set(jkfToPieceType(kind), w);
              }
            }
            break;
          default:
            return new Error("initial position preset not supported: " + jkf.initial.preset);
        }
      }
      const record = new Record(position);
      Object.entries(jkf.header).forEach(([key, value]) => {
        const metadataKey = kakinokiToMetadataKey(key);
        if (metadataKey) {
          record.metadata.setStandardMetadata(metadataKey, value);
        } else {
          record.metadata.setCustomMetadata(key, value);
        }
      });
      const stack = [{ ply: 0, moves: jkf.moves }];
      while (stack.length > 0) {
        const entry = stack.pop();
        record.goto(entry.ply);
        for (const m of entry.moves) {
          const ply = record.current.ply;
          if (m.move) {
            let from;
            if (m.move.from) {
              from = new Square(m.move.from.x, m.move.from.y);
            } else if (m.move.relative && m.move.relative !== "H") {
              return new Error("unnormalized-JKF not supported.");
            } else {
              from = jkfToPieceType(m.move.piece);
            }
            let to;
            if (m.move.to) {
              to = new Square(m.move.to.x, m.move.to.y);
            } else if (m.move.same && record.current.prev?.move instanceof Move) {
              to = record.current.prev.move.to;
            } else {
              return new Error("invalid move: " + JSON.stringify(m.move));
            }
            let move = record.position.createMove(from, to);
            if (!move) {
              return new Error("invalid move: " + JSON.stringify(m.move));
            }
            if (m.move.promote) {
              move = move.withPromote();
            }
            record.append(move, { ignoreValidation: true });
          }
          if (m.special) {
            const move = getSpecialMoveByName(m.special, record.current.nextColor);
            if (move) {
              record.append(move);
            }
          }
          if (m.time) {
            record.current.setElapsedMs(jkfTimeToMs(m.time.now));
          }
          if (m.comments) {
            record.current.comment = m.comments.join("\n");
          }
          if (m.forks) {
            for (let i = m.forks.length - 1; i >= 0; i--) {
              stack.push({ ply, moves: m.forks[i] });
            }
          }
        }
      }
      record.goto(0);
      record.resetAllBranchSelection();
      return record;
    } catch (e) {
      return new Error("failed to  JKF: " + e);
    }
  }
  function buildJKFMoves(node, basePos) {
    const position = basePos.clone();
    const moves = [];
    for (; node; node = node.next) {
      const entry = {
        time: {
          now: msToJKFTimeMS(node.elapsedMs),
          total: msToJKFTimeHMS(node.totalElapsedMs)
        }
      };
      if (node.move instanceof Move) {
        const move = node.move;
        entry.move = {
          color: colorToJKF(move.color),
          piece: pieceTypeToJKF(move.pieceType),
          to: {
            x: move.to.file,
            y: move.to.rank
          }
        };
        if (move.from instanceof Square) {
          entry.move.from = {
            x: move.from.file,
            y: move.from.rank
          };
          if (node.prev?.move instanceof Move && node.prev.move.to === move.to) {
            entry.move.same = true;
          }
          if (move.promote) {
            entry.move.promote = true;
          } else if (isPromotable(move.pieceType) && (isPromotableRank(move.color, move.from.rank) || isPromotableRank(move.color, move.to.rank))) {
            entry.move.promote = false;
          }
          if (move.capturedPieceType) {
            entry.move.capture = pieceTypeToJKF(move.capturedPieceType);
          }
        }
        const relative = getDirectionModifier(move, position).split("").map((s) => {
          return directionModifierToJKF[s] || "";
        }).join("");
        if (relative) {
          entry.move.relative = relative;
        }
      } else {
        const command = getCSASpecialMoveName(node.move, node.nextColor);
        if (!command) {
          break;
        }
        entry.special = command;
      }
      if (node.comment) {
        entry.comments = node.comment.trimEnd().split("\n");
      }
      if (node.isFirstBranch) {
        const forks = [];
        for (let branch = node.branch; branch; branch = branch.branch) {
          forks.push(buildJKFMoves(branch, position));
        }
        if (forks.length !== 0) {
          entry.forks = forks;
        }
      }
      moves.push(entry);
      if (node.move instanceof Move) {
        if (!position.doMove(node.move, { ignoreValidation: true })) {
          break;
        }
      }
    }
    return moves;
  }
  function exportJKFString(record) {
    return JSON.stringify(exportJKF(record));
  }
  function exportJKF(record) {
    const header = {};
    for (const key of record.metadata.standardMetadataKeys) {
      const value = record.metadata.getStandardMetadata(key);
      if (value) {
        header[metadataKeyToKakinoki(key)] = value;
      }
    }
    for (const key of record.metadata.customMetadataKeys) {
      const value = record.metadata.getCustomMetadata(key);
      if (value) {
        header[key] = value;
      }
    }
    let initial;
    const blackHand = record.initialPosition.blackHand;
    const whiteHand = record.initialPosition.whiteHand;
    switch (record.initialPosition.sfen) {
      case InitialPositionSFEN.STANDARD:
        initial = { preset: "HIRATE" };
        break;
      case InitialPositionSFEN.HANDICAP_LANCE:
        initial = { preset: "KY" };
        break;
      case InitialPositionSFEN.HANDICAP_RIGHT_LANCE:
        initial = { preset: "KY_R" };
        break;
      case InitialPositionSFEN.HANDICAP_BISHOP:
        initial = { preset: "KA" };
        break;
      case InitialPositionSFEN.HANDICAP_ROOK:
        initial = { preset: "HI" };
        break;
      case InitialPositionSFEN.HANDICAP_ROOK_LANCE:
        initial = { preset: "HIKY" };
        break;
      case InitialPositionSFEN.HANDICAP_2PIECES:
        initial = { preset: "2" };
        break;
      case InitialPositionSFEN.HANDICAP_4PIECES:
        initial = { preset: "4" };
        break;
      case InitialPositionSFEN.HANDICAP_6PIECES:
        initial = { preset: "6" };
        break;
      case InitialPositionSFEN.HANDICAP_8PIECES:
        initial = { preset: "8" };
        break;
      case InitialPositionSFEN.HANDICAP_10PIECES:
        initial = { preset: "10" };
        break;
      default:
        initial = {
          preset: "OTHER",
          data: {
            color: colorToJKF(record.initialPosition.color),
            board: (function() {
              const board = [[], [], [], [], [], [], [], [], []];
              for (let x = 1; x <= 9; x++) {
                for (let y = 1; y <= 9; y++) {
                  const square = new Square(x, y);
                  const piece = record.initialPosition.board.at(square);
                  board[x - 1][y - 1] = piece ? {
                    color: colorToJKF(piece.color),
                    kind: pieceTypeToJKF(piece.type)
                  } : {};
                }
              }
              return board;
            })(),
            hands: [
              {
                FU: blackHand.count(PieceType.PAWN),
                KY: blackHand.count(PieceType.LANCE),
                KE: blackHand.count(PieceType.KNIGHT),
                GI: blackHand.count(PieceType.SILVER),
                KI: blackHand.count(PieceType.GOLD),
                KA: blackHand.count(PieceType.BISHOP),
                HI: blackHand.count(PieceType.ROOK)
              },
              {
                FU: whiteHand.count(PieceType.PAWN),
                KY: whiteHand.count(PieceType.LANCE),
                KE: whiteHand.count(PieceType.KNIGHT),
                GI: whiteHand.count(PieceType.SILVER),
                KI: whiteHand.count(PieceType.GOLD),
                KA: whiteHand.count(PieceType.BISHOP),
                HI: whiteHand.count(PieceType.ROOK)
              }
            ]
          }
        };
        break;
    }
    const moves = [
      record.first.comment ? { comments: record.first.comment.trimEnd().split("\n") } : {},
      ...record.first.next ? buildJKFMoves(record.first.next, record.initialPosition) : []
    ];
    return {
      header,
      initial,
      moves
    };
  }

  // ../dl/ahoshogi/package/node_modules/tsshogi/dist/esm/detect.mjs
  var RecordFormatType;
  (function(RecordFormatType2) {
    RecordFormatType2[RecordFormatType2["USI"] = 0] = "USI";
    RecordFormatType2[RecordFormatType2["SFEN"] = 1] = "SFEN";
    RecordFormatType2[RecordFormatType2["KIF"] = 2] = "KIF";
    RecordFormatType2[RecordFormatType2["KI2"] = 3] = "KI2";
    RecordFormatType2[RecordFormatType2["CSA"] = 4] = "CSA";
    RecordFormatType2[RecordFormatType2["JKF"] = 5] = "JKF";
    RecordFormatType2[RecordFormatType2["USEN"] = 6] = "USEN";
  })(RecordFormatType || (RecordFormatType = {}));
  function detectRecordFormat(data) {
    if (data === "position startpos" || data === "startpos" || data.startsWith("position sfen ") || data.startsWith("position startpos ") || data.startsWith("sfen ") || data.startsWith("startpos ") || data.startsWith("moves ")) {
      return RecordFormatType.USI;
    }
    if (Position.isValidSFEN(data)) {
      return RecordFormatType.SFEN;
    }
    if (/^[\s\r\n]*{/.test(data) && /}[\s\r\n]*$/.test(data)) {
      return RecordFormatType.JKF;
    }
    if (/^[-_.A-Za-z0-9]*~[0-9]*\.[0-9A-Za-z]*\.[a-z]?(~|$)/.test(data)) {
      return RecordFormatType.USEN;
    }
    const pattKIF = /(^|\n)[ \u3000]*[#0-9開終棋手戦表持秒記消場掲備先後作発出完分受]/g;
    const pattKI2 = /(^|\n)[ \u3000]*[#▲△▼▽☗☖開終棋手戦表持秒記消場掲備先後作発出完分受]/g;
    const pattCSA = /(^|,|\n)[-+$%'VNPT]/g;
    const matchedKIF = data.match(pattKIF);
    const matchedKI2 = data.match(pattKI2);
    const matchedCSA = data.match(pattCSA);
    const evalKIF = matchedKIF?.length || 0;
    const evalKI2 = matchedKI2?.length || 0;
    const evalCSA = matchedCSA?.length || 0;
    return evalKIF >= evalCSA && evalKIF >= evalKI2 ? RecordFormatType.KIF : evalKI2 >= evalCSA ? RecordFormatType.KI2 : RecordFormatType.CSA;
  }
  return __toCommonJS(index_exports);
})();

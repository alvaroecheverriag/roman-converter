const expect = chai.expect;

/* =========================
   INTEGER TO ROMAN TESTS
========================= */

describe('integerToRoman', function () {

  it('TC1 should convert 1 to I', function () {
    expect(integerToRoman(1)).to.equal('I');
  });

  it('TC2 should convert 9 to IX', function () {
    expect(integerToRoman(9)).to.equal('IX');
  });

  it('TC3 should convert 72 to LXXII', function () {
    expect(integerToRoman(72)).to.equal('LXXII');
  });

  it('TC4 should convert 2999 to MMCMXCIX', function () {
    expect(integerToRoman(2999)).to.equal('MMCMXCIX');
  });

  it('TC5 should convert 3999 to MMMCMXCIX', function () {
    expect(integerToRoman(3999)).to.equal('MMMCMXCIX');
  });

  it('TC6 should fail for 0', function () {
    expect(()=>integerToRoman(0)).to.throw();
  });

  it('TC7 should fail for negative numbers', function () {
    expect(()=>integerToRoman(-5)).to.throw();
  });

  it('TC8 should fail for values above 3999', function () {
    expect(()=>integerToRoman(10000)).to.throw();
  });

});


/* =========================
   ROMAN TO INTEGER TESTS
========================= */

describe('romanToInteger', function () {

  it('TC9 should convert I to 1', function () {
      expect(romanToInteger("I")).to.equal(1);
  });

  it('TC10 should convert IX to 9', function () {
      expect(romanToInteger("IX")).to.equal(9);
  });

  it('TC11 should convert LXXII to 72', function () {
      expect(romanToInteger("LXXII")).to.equal(72);
  });

  it('TC12 should convert MMCMXCIX to 2999', function () {
      expect(romanToInteger("MMCMXCIX")).to.equal(2999);
  });

  it('TC13 should convert MMMCMXCIX to 3999', function () {
      expect(romanToInteger("MMMCMXCIX")).to.equal(3999);
  });

  it('TC14 should fail for empty input', function () {
      expect(()=>romanToInteger("")).to.throw();
  });

  it('TC15 should fail for IIII', function () {
      expect(()=>romanToInteger("IIII")).to.throw();
  });

  it('TC16 should fail for VX', function () {
      expect(()=>romanToInteger("VX")).to.throw();
  });

  it('TC17 should fail for invalid letters', function () {
      expect(()=>romanToInteger("ABC")).to.throw();
  });

});
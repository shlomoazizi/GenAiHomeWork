function calcVolume(koter, h) {
    const radius =koter/2;
    const p =3.14
    let volume   = (p*(radius**2)*h) ;
    
    console.log('volume:' , volume  );
}
calcVolume(8,4);
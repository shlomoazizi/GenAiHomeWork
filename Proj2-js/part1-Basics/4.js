function showTime(min) {
    const hour  =Math.trunc(min/60);
    const mintue = min % 60;
     console.log('hour :' , hour , 'minute :' ,mintue  );
}
showTime(80);
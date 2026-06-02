function numberStatus(num)
{

switch (true) {
  case num === 0: 
    console.log('ZERO');
    break;
  case num > 0:
    console.log('POSITIVE');
    break;
  case num < 0:
    console.log('NEGETIVE');
    break;
}
}
numberStatus(45);
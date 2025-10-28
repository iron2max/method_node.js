// activity 1
// var fs = require('fs');
// fs.writeFile('method.txt', 'i am avyukt i like non-veg', function (err){
//     if (err) throw err;
//     console.log('File content changed successfully');
// }
// );

// activity 2
// var Fs = require('fs');
// Fs.unlink('method.txt', function(err){
//     if (err) throw err;
//     console.log('File deleted successfully');
// }
// );

// activity 3
var Fs = require('fs');
Fs.rename('method.txt', 'newMethod.txt', function(err){
    if (err) throw err;
    console.log('File renamed successfully');
}
);
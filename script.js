$(document).ready(function() {
    
    // Hide/Show Password dengan Button
    $('#toggleBtn').click(function() {
        var passwordField = $('#password');
        var button = $(this);
        
        if (passwordField.attr('type') === 'password') {
            passwordField.attr('type', 'text');
            button.text('Sembunyikan');
        } else {
            passwordField.attr('type', 'password');
            button.text('Tampilkan');
        }
    });

});